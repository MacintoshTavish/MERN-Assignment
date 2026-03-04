import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl } from 'react-leaflet';
import { Icon } from 'leaflet';
import io from 'socket.io-client';
import { useAuth } from '../context/AuthContext';
import { placesAPI, overpassAPI } from '../services/api';
import { Alert, Spinner, Badge, Input, Button, ButtonGroup } from 'reactstrap';

// Socket.io connection
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

// Fix for default marker icon in React-Leaflet
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
    iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
    iconUrl: require('leaflet/dist/images/marker-icon.png'),
    shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Custom icons for different categories
const getPlaceIcon = (category) => {
    const iconColors = {
        restaurant: '🍽️',
        cafe: '☕',
        historical: '🏛️',
        trail: '🥾'
    };

    return new Icon({
        iconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><text x="10" y="30" font-size="30">${iconColors[category] || '📍'}</text></svg>`,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
};

// User location icon (current user)
const userLocationIcon = new Icon({
    iconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"><circle cx="15" cy="15" r="10" fill="%23007bff" stroke="white" stroke-width="3"/></svg>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
});

// Other users' location icon
const otherUserIcon = new Icon({
    iconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"><circle cx="15" cy="15" r="10" fill="%2328a745" stroke="white" stroke-width="3"/></svg>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
});

// Component to recenter map when user location or city search changes
const RecenterMap = ({ center, zoom }) => {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.setView(center, zoom || map.getZoom());
        }
    }, [center, zoom, map]);
    return null;
};

// Component to invalidate map size when panels toggle
const InvalidateMapSize = ({ leftOpen, rightOpen }) => {
    const map = useMap();
    useEffect(() => {
        // Delay to allow CSS transition to complete (300ms transition + 100ms buffer)
        const timer = setTimeout(() => {
            map.invalidateSize();
        }, 400);
        return () => clearTimeout(timer);
    }, [leftOpen, rightOpen, map]);
    return null;
};

const Map = () => {
    const { user } = useAuth();
    const socketRef = useRef(null);

    // Map state
    const [userLocation, setUserLocation] = useState(null);
    const [places, setPlaces] = useState([]);
    const [otherUsers, setOtherUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [locationError, setLocationError] = useState('');

    // Default center (Delhi, India) - will update when user location is available
    const defaultCenter = [28.6139, 77.2090];
    const [mapCenter, setMapCenter] = useState(defaultCenter);
    const [mapZoom, setMapZoom] = useState(13);

    // City search state
    const [citySearch, setCitySearch] = useState('');
    const [searchLoading, setSearchLoading] = useState(false);

    // Category filter state
    const [selectedCategory, setSelectedCategory] = useState('all');

    // Panel visibility state
    const [leftPanelOpen, setLeftPanelOpen] = useState(true);
    const [rightPanelOpen, setRightPanelOpen] = useState(true);

    // Fetch places from API
    useEffect(() => {
        const fetchPlaces = async () => {
            try {
                const response = await placesAPI.getAll();
                if (response.data.success) {
                    setPlaces(response.data.places);
                }
            } catch (err) {
                console.error('Error fetching places:', err);
                setError('Failed to load places');
            } finally {
                setLoading(false);
            }
        };

        fetchPlaces();
    }, []);

    // Get user's current location using Geolocation API
    useEffect(() => {
        if ('geolocation' in navigator) {
            const watchId = navigator.geolocation.watchPosition(
                (position) => {
                    const { latitude, longitude, accuracy } = position.coords;
                    const newLocation = {
                        lat: latitude,
                        lng: longitude,
                        accuracy: accuracy
                    };

                    setUserLocation(newLocation);
                    setMapCenter([latitude, longitude]);
                    setLocationError('');

                    // Send location update to server via Socket.io
                    if (socketRef.current) {
                        socketRef.current.emit('locationUpdate', {
                            lat: latitude,
                            lng: longitude,
                            accuracy: accuracy,
                            timestamp: Date.now()
                        });
                    }
                },
                (err) => {
                    console.error('Geolocation error:', err);
                    setLocationError('Unable to access your location. Please enable location services.');
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );

            return () => {
                navigator.geolocation.clearWatch(watchId);
            };
        } else {
            setLocationError('Geolocation is not supported by your browser');
        }
    }, []);

    // Socket.io for real-time tracking
    useEffect(() => {
        // Connect to Socket.io server
        socketRef.current = io(SOCKET_URL, {
            transports: ['websocket', 'polling']
        });

        // Join the tracking room
        socketRef.current.emit('join', {
            username: user?.username,
            userId: user?.id
        });

        // Listen for current users
        socketRef.current.on('currentUsers', (users) => {
            // Filter out current user and users without location
            const filteredUsers = users.filter(u =>
                u.socketId !== socketRef.current.id &&
                u.userId !== user?.id &&
                u.location
            );
            setOtherUsers(filteredUsers);
        });

        // Listen for new user joined
        socketRef.current.on('userJoined', (userData) => {
            console.log('User joined:', userData.username);
        });

        // Listen for user location updates
        socketRef.current.on('userLocationUpdate', (data) => {
            // Don't add current user to other users list
            if (data.socketId === socketRef.current.id) return;

            setOtherUsers(prevUsers => {
                const existingUserIndex = prevUsers.findIndex(u => u.socketId === data.socketId);

                if (existingUserIndex !== -1) {
                    // Update existing user
                    const updated = [...prevUsers];
                    updated[existingUserIndex] = {
                        ...updated[existingUserIndex],
                        location: data.location
                    };
                    return updated;
                } else {
                    // Add new user (but not if it's the current user)
                    return [...prevUsers, {
                        socketId: data.socketId,
                        username: data.username,
                        location: data.location
                    }];
                }
            });
        });

        // Listen for user left
        socketRef.current.on('userLeft', (socketId) => {
            setOtherUsers(prevUsers => prevUsers.filter(u => u.socketId !== socketId));
        });

        // Cleanup on unmount
        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [user]);

    // City search using Nominatim (OpenStreetMap Geocoding API)
    const handleCitySearch = async (e) => {
        e.preventDefault();
        if (!citySearch.trim()) return;

        setSearchLoading(true);
        try {
            // Step 1: Find city coordinates
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(citySearch)}&limit=1`
            );
            const data = await response.json();

            if (data && data.length > 0) {
                const { lat, lon } = data[0];
                const latitude = parseFloat(lat);
                const longitude = parseFloat(lon);

                setMapCenter([latitude, longitude]);
                setMapZoom(12);
                setError('');

                // Step 2: Fetch nearby places from OpenStreetMap
                try {
                    const placesResponse = await overpassAPI.getNearby(latitude, longitude, 5000);
                    if (placesResponse.data.success && placesResponse.data.places.length > 0) {
                        // Replace current places with fetched ones
                        setPlaces(placesResponse.data.places);
                        console.log(`✅ Fetched ${placesResponse.data.count} real places from OpenStreetMap`);
                    } else {
                        // No places found, reload seeded data
                        console.log('No places found, loading seeded data...');
                        const response = await placesAPI.getAll();
                        if (response.data.success) {
                            setPlaces(response.data.places);
                        }
                    }
                } catch (placesErr) {
                    console.error('⚠️ OpenStreetMap API busy or failed:', placesErr.message);
                    // Fall back to seeded data
                    try {
                        const response = await placesAPI.getAll();
                        if (response.data.success) {
                            setPlaces(response.data.places);
                        }
                    } catch (seedErr) {
                        console.error('Error loading seeded data:', seedErr);
                    }
                    setError('OpenStreetMap API is busy. Showing demo places instead.');
                    setTimeout(() => setError(''), 5000);
                }
            } else {
                setError(`City "${citySearch}" not found. Try another search.`);
            }
        } catch (err) {
            console.error('Geocoding error:', err);
            setError('Failed to search for city. Please try again.');
        } finally {
            setSearchLoading(false);
        }
    };

    // Filter places by category
    const filteredPlaces = selectedCategory === 'all'
        ? places
        : places.filter(place => place.category === selectedCategory);

    // Recenter on user location
    const handleFindMyLocation = () => {
        if (userLocation) {
            setMapCenter([userLocation.lat, userLocation.lng]);
            setMapZoom(15);
        } else {
            alert('Location not available. Please enable location services.');
        }
    };

    if (loading) {
        return (
            <div className="loading-spinner">
                <Spinner color="primary" style={{ width: '3rem', height: '3rem' }} />
                <p className="mt-3">Loading map...</p>
            </div>
        );
    }

    return (
        <div className="map-container">
            {/* Error notification - compact, top-right */}
            {error && (
                <div style={{
                    position: 'absolute',
                    top: '90px',
                    right: rightPanelOpen ? '280px' : '20px',
                    zIndex: 1001,
                    background: '#ff4444',
                    color: '#fff',
                    padding: '12px 16px',
                    borderRadius: '4px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                    fontSize: '13px',
                    transition: 'right 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}>
                    <span>{error}</span>
                    <button
                        onClick={() => setError('')}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#fff',
                            cursor: 'pointer',
                            fontSize: '18px',
                            padding: 0
                        }}
                    >
                        ✕
                    </button>
                </div>
            )}


            {/* City Search Bar - Professional */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                background: '#1a1a1a',
                padding: '16px 20px',
                borderBottom: '1px solid #333',
                boxShadow: '0 2px 10px rgba(0,0,0,0.5)'
            }}>
                <form onSubmit={handleCitySearch} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <Input
                        type="text"
                        placeholder="Search any city worldwide..."
                        value={citySearch}
                        onChange={(e) => setCitySearch(e.target.value)}
                        style={{
                            flex: 1,
                            background: '#2a2a2a',
                            border: '1px solid #444',
                            color: '#fff',
                            padding: '12px 16px',
                            fontSize: '14px',
                            borderRadius: '4px'
                        }}
                    />
                    <Button
                        type="submit"
                        disabled={searchLoading}
                        style={{
                            background: '#fff',
                            color: '#000',
                            border: 'none',
                            padding: '12px 24px',
                            fontWeight: '600',
                            fontSize: '14px',
                            borderRadius: '4px'
                        }}
                    >
                        {searchLoading ? 'Searching...' : 'Search'}
                    </Button>
                    <Button
                        onClick={() => {
                            setMapCenter(defaultCenter);
                            setMapZoom(13);
                            setCitySearch('');
                        }}
                        style={{
                            background: '#2a2a2a',
                            color: '#fff',
                            border: '1px solid #444',
                            padding: '12px 20px',
                            fontWeight: '600',
                            fontSize: '14px',
                            borderRadius: '4px'
                        }}
                    >
                        Reset
                    </Button>
                </form>
            </div>

            {/* Category Filter - Professional */}
            <div style={{
                position: 'absolute',
                top: 73,
                left: leftPanelOpen ? 0 : '-240px',
                bottom: 0,
                zIndex: 1000,
                background: '#1a1a1a',
                width: '240px',
                borderRight: '1px solid #333',
                padding: '20px',
                overflowY: 'auto',
                boxShadow: '2px 0 10px rgba(0,0,0,0.5)',
                transition: 'left 0.3s ease'
            }}>
                {/* Close button */}
                <button
                    onClick={() => setLeftPanelOpen(false)}
                    style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'transparent',
                        border: 'none',
                        color: '#999',
                        fontSize: '20px',
                        cursor: 'pointer',
                        padding: '4px 8px'
                    }}
                >
                    ✕
                </button>
                <h6 style={{
                    marginBottom: '16px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#999',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                }}>
                    Filter Places
                </h6>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                        { key: 'all', label: 'All Places' },
                        { key: 'restaurant', label: 'Restaurants' },
                        { key: 'cafe', label: 'Cafes' },
                        { key: 'historical', label: 'Historical' },
                        { key: 'trail', label: 'Trails' }
                    ].map(cat => {
                        const count = cat.key === 'all'
                            ? places.length
                            : places.filter(p => p.category === cat.key).length;
                        const isActive = selectedCategory === cat.key;

                        return (
                            <button
                                key={cat.key}
                                onClick={() => setSelectedCategory(cat.key)}
                                style={{
                                    background: isActive ? '#fff' : 'transparent',
                                    color: isActive ? '#000' : '#fff',
                                    border: '1px solid',
                                    borderColor: isActive ? '#fff' : '#444',
                                    padding: '12px 16px',
                                    fontWeight: '600',
                                    fontSize: '14px',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                <span>{cat.label}</span>
                                <span style={{
                                    background: isActive ? '#000' : '#2a2a2a',
                                    color: isActive ? '#fff' : '#999',
                                    padding: '2px 8px',
                                    borderRadius: '10px',
                                    fontSize: '12px',
                                    fontWeight: '700'
                                }}>
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Active Users Sidebar - Professional */}
            <div style={{
                position: 'absolute',
                top: 73,
                right: rightPanelOpen ? 0 : '-260px',
                bottom: 0,
                zIndex: 1000,
                background: '#1a1a1a',
                width: '260px',
                borderLeft: '1px solid #333',
                padding: '20px',
                overflowY: 'auto',
                boxShadow: '-2px 0 10px rgba(0,0,0,0.5)',
                transition: 'right 0.3s ease'
            }}>
                {/* Close button */}
                <button
                    onClick={() => setRightPanelOpen(false)}
                    style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'transparent',
                        border: 'none',
                        color: '#999',
                        fontSize: '20px',
                        cursor: 'pointer',
                        padding: '4px 8px'
                    }}
                >
                    ✕
                </button>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px'
                }}>
                    <h6 style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        color: '#999',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        margin: 0
                    }}>
                        Active Users
                    </h6>
                    <span style={{
                        background: '#2a2a2a',
                        color: '#fff',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: '700'
                    }}>
                        {otherUsers.length + 1}
                    </span>
                </div>

                {/* Current User */}
                <div style={{
                    background: '#2a2a2a',
                    border: '1px solid #444',
                    padding: '12px',
                    borderRadius: '4px',
                    marginBottom: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                }}>
                    <div style={{
                        width: '8px',
                        height: '8px',
                        background: '#00ff00',
                        borderRadius: '50%'
                    }}></div>
                    <div style={{ flex: 1 }}>
                        <div style={{
                            color: '#fff',
                            fontSize: '14px',
                            fontWeight: '600',
                            marginBottom: '2px'
                        }}>
                            {user?.username}
                        </div>
                        <div style={{
                            color: '#999',
                            fontSize: '11px'
                        }}>
                            You
                        </div>
                    </div>
                </div>

                {/* Other Users */}
                {otherUsers.length > 0 ? (
                    otherUsers.map((otherUser) => (
                        <div key={otherUser.socketId} style={{
                            background: '#2a2a2a',
                            border: '1px solid #444',
                            padding: '12px',
                            borderRadius: '4px',
                            marginBottom: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px'
                        }}>
                            <div style={{
                                width: '8px',
                                height: '8px',
                                background: '#00ff00',
                                borderRadius: '50%'
                            }}></div>
                            <div style={{ flex: 1 }}>
                                <div style={{
                                    color: '#fff',
                                    fontSize: '14px',
                                    fontWeight: '600'
                                }}>
                                    {otherUser.username}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{
                        padding: '20px',
                        textAlign: 'center',
                        color: '#666',
                        fontSize: '13px'
                    }}>
                        No other users online
                    </div>
                )}
            </div>

            {/* Toggle buttons for panels when closed */}
            {!leftPanelOpen && (
                <button
                    onClick={() => setLeftPanelOpen(true)}
                    style={{
                        position: 'absolute',
                        top: '90px',
                        left: '10px',
                        zIndex: 1001,
                        background: '#1a1a1a',
                        border: '1px solid #333',
                        color: '#fff',
                        padding: '12px 8px',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        fontSize: '16px',
                        boxShadow: '2px 2px 10px rgba(0,0,0,0.5)'
                    }}
                >
                    ☰
                </button>
            )}

            {!rightPanelOpen && (
                <button
                    onClick={() => setRightPanelOpen(true)}
                    style={{
                        position: 'absolute',
                        top: '90px',
                        right: '10px',
                        zIndex: 1001,
                        background: '#1a1a1a',
                        border: '1px solid #333',
                        color: '#fff',
                        padding: '12px 8px',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        fontSize: '16px',
                        boxShadow: '-2px 2px 10px rgba(0,0,0,0.5)'
                    }}
                >
                    👥
                </button>
            )}

            {/* My Location Button - Bottom Right */}
            <button
                onClick={handleFindMyLocation}
                style={{
                    position: 'absolute',
                    bottom: '30px',
                    right: rightPanelOpen ? '280px' : '30px',
                    zIndex: 1001,
                    background: '#1a1a1a',
                    border: '1px solid #333',
                    color: '#fff',
                    width: '44px',
                    height: '44px',
                    cursor: 'pointer',
                    borderRadius: '4px',
                    fontSize: '20px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'right 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#2a2a2a'}
                onMouseOut={(e) => e.target.style.background = '#1a1a1a'}
                title="Find My Location"
            >
                📍
            </button>

            {/* Leaflet Map */}
            <div style={{
                position: 'absolute',
                top: '73px',
                left: leftPanelOpen ? '240px' : '0',
                right: rightPanelOpen ? '260px' : '0',
                bottom: 0,
                zIndex: 1,
                transition: 'left 0.3s ease, right 0.3s ease'
            }}>
                <MapContainer
                    center={mapCenter}
                    zoom={13}
                    scrollWheelZoom={true}
                    zoomControl={false}
                    style={{
                        width: '100%',
                        height: '100%'
                    }}
                >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Zoom Control - Bottom Left */}
                <ZoomControl position="bottomleft" />

                {/* Recenter map when user location or city search changes */}
                <RecenterMap center={mapCenter} zoom={mapZoom} />

                {/* Invalidate map size when panels toggle */}
                <InvalidateMapSize leftOpen={leftPanelOpen} rightOpen={rightPanelOpen} />

                {/* Current User's Location */}
                {userLocation && (
                    <Marker
                        position={[userLocation.lat, userLocation.lng]}
                        icon={userLocationIcon}
                    >
                        <Popup>
                            <div>
                                <strong>Your Location</strong>
                                <br />
                                <small>Accuracy: ±{Math.round(userLocation.accuracy)}m</small>
                            </div>
                        </Popup>
                    </Marker>
                )}

                {/* Place Markers (Filtered by Category) */}
                {filteredPlaces.map((place) => (
                    <Marker
                        key={place._id}
                        position={[place.location.coordinates[1], place.location.coordinates[0]]} // [lat, lng]
                        icon={getPlaceIcon(place.category)}
                    >
                        <Popup className="custom-popup place-popup">
                            <div>
                                <h5>{place.name}</h5>
                                <Badge color="info" className="mb-2">
                                    {place.category}
                                </Badge>

                                {place.rating > 0 && (
                                    <p className="rating">⭐ {place.rating.toFixed(1)}/5</p>
                                )}

                                {place.address && (
                                    <p><strong>Address:</strong> {place.address}</p>
                                )}

                                {place.description && (
                                    <p><em>{place.description}</em></p>
                                )}
                            </div>
                        </Popup>
                    </Marker>
                ))}

                {/* Other Users' Locations */}
                {otherUsers.map((otherUser) => (
                    otherUser.location && (
                        <Marker
                            key={otherUser.socketId}
                            position={[otherUser.location.lat, otherUser.location.lng]}
                            icon={otherUserIcon}
                        >
                            <Popup>
                                <div>
                                    <strong>{otherUser.username}</strong>
                                    <br />
                                    <small>Online now</small>
                                </div>
                            </Popup>
                        </Marker>
                    )
                ))}
                </MapContainer>
            </div>

            {/* Map Info (Bottom Right) */}
            <div style={{
                position: 'absolute',
                bottom: 20,
                right: 20,
                background: '#1a1a1a',
                border: '1px solid #333',
                padding: '8px 12px',
                borderRadius: '4px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
                zIndex: 1000,
                fontSize: '0.85rem',
                color: '#fff'
            }}>
                <strong>Showing:</strong> {filteredPlaces.length}/{places.length} places | <strong>Users:</strong> {otherUsers.length + 1}
            </div>
        </div>
    );
};

export default Map;
