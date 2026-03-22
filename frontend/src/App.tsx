import React, { useState, useEffect } from 'react';
import './App.css';
// @ts-ignore
import { Loader } from '@googlemaps/js-api-loader';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';

declare global {
  interface Window {
    google: any;
  }
}

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDkhbTvLvaNVqLv_Om3k6W_Xo0x1-5Eg8s",
  authDomain: "checheche-30e26.firebaseapp.com",
  projectId: "checheche-30e26",
  storageBucket: "checheche-30e26.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const auth = app.auth();
const provider = new firebase.auth.GoogleAuthProvider();

interface Shop {
  id?: string;
  name: string;
  lat: number;
  lng: number;
  description?: string;
  distance?: number;
  type?: string; // 日式、港式等
  rating?: number; // 1-5
  hours?: string; // 營業時間
}

const App: React.FC = () => {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [nearbyShops, setNearbyShops] = useState<Shop[]>([]);
  const [filteredShops, setFilteredShops] = useState<Shop[]>([]);
  const [map, setMap] = useState<any>(null);
  const [mapError, setMapError] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [searchRadius, setSearchRadius] = useState<number>(5);
  const [user, setUser] = useState<firebase.User | null>(null);
  const [savedPlaces, setSavedPlaces] = useState<Shop[]>([]);
  const [showSavedPlaces, setShowSavedPlaces] = useState<boolean>(false);
  const [currentShopIndex, setCurrentShopIndex] = useState<number>(0);

  // 食物類型清單
  const cuisineTypes = ['all', '日式', '港式', '中式', '義大利式', '美式', '韓式'];

  // 篩選店家邏輯
  useEffect(() => {
    let filtered = nearbyShops;
    if (selectedType !== 'all') {
      filtered = filtered.filter(shop => shop.type === selectedType);
    }
    if (minRating > 0) {
      filtered = filtered.filter(shop => (shop.rating || 0) >= minRating);
    }
    setFilteredShops(filtered);
  }, [nearbyShops, selectedType, minRating]);

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  }, []);

  useEffect(() => {
    if (userLocation) {
      const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
      if (!apiKey || apiKey === 'your_google_maps_api_key_here') {
        setMapError('Google Maps API Key 未設置或無效。請在 .env 文件中設置有效的 API Key。');
        return;
      }

      // Load Google Maps
      const loader = new Loader({
        apiKey: apiKey,
        version: 'weekly',
      });

      loader.load().then(() => {
        const mapElement = document.getElementById('map') as HTMLElement;
        const googleMap = new window.google.maps.Map(mapElement, {
          center: userLocation,
          zoom: 15,
        });
        setMap(googleMap);
        setMapError('');

        // Fetch nearby shops from backend
        fetchNearbyShops(userLocation);
      }).catch((error: any) => {
        console.error('Error loading Google Maps:', error);
        setMapError('無法載入 Google 地圖。請檢查 API Key 是否正確設置。');
      });
    }
  }, [userLocation]);

  useEffect(() => {
    if (map && nearbyShops.length > 0) {
      // Add markers to map
      nearbyShops.forEach((shop: Shop) => {
        new window.google.maps.Marker({
          position: { lat: shop.lat, lng: shop.lng },
          map: map,
          title: shop.name,
        });
      });
    }
  }, [map, nearbyShops]);

  useEffect(() => {
    if (filteredShops.length === 0) {
      setCurrentShopIndex(0);
      return;
    }
    if (currentShopIndex >= filteredShops.length) {
      setCurrentShopIndex(0);
    }
  }, [filteredShops, currentShopIndex]);

  const nextCarouselShop = () => {
    if (!filteredShops.length) return;
    setCurrentShopIndex((prev) => (prev + 1) % filteredShops.length);
  };

  const prevCarouselShop = () => {
    if (!filteredShops.length) return;
    setCurrentShopIndex((prev) => (prev - 1 + filteredShops.length) % filteredShops.length);
  };

  const fetchNearbyShops = async (location: { lat: number; lng: number }, radius: number = searchRadius) => {
    try {
      const response = await fetch(`http://localhost:8000/nearby-shops?lat=${location.lat}&lng=${location.lng}&radius=${radius}`);
      const shops: Shop[] = await response.json();
      setNearbyShops(shops);
    } catch (error) {
      console.error('Error fetching shops:', error);
    }
  };

  const openNavigation = (shop: Shop) => {
    if (!userLocation) return;
    // Google Maps navigation URL
    const mapsUrl = `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${shop.lat},${shop.lng}`;
    window.open(mapsUrl, '_blank');
  };

  const handleSearchRadiusChange = (newRadius: number) => {
    setSearchRadius(newRadius);
    if (userLocation) {
      fetchNearbyShops(userLocation, newRadius);
    }
  };

  // Google 登入
  const signInWithGoogle = async () => {
    try {
      const result = await auth.signInWithPopup(provider);
      const signedUser = result.user;
      setUser(signedUser);
      const credential = result.credential as firebase.auth.OAuthCredential;
      const accessToken = credential?.accessToken;
      await fetchSavedPlaces(signedUser, accessToken);
    } catch (error) {
      console.error('登入失敗:', error);
      setMapError('登入失敗，請確認 Google 帳號權限。');
    }
  };

  // 登出
  const signOutUser = async () => {
    try {
      await auth.signOut();
      setUser(null);
      setSavedPlaces([]);
    } catch (error) {
      console.error('登出失敗:', error);
      setMapError('登出失敗，請重試。');
    }
  };

  // 獲取 Google Maps 儲存地點
  const fetchSavedPlaces = async (currentUser: firebase.User | null, accessToken?: string) => {
    if (!currentUser) return;
    try {
      const headers: any = { 'Content-Type': 'application/json' };
      if (accessToken) {
        headers.Authorization = `Bearer ${accessToken}`;
      }

      const response = await fetch(`http://localhost:8000/saved-places?userId=${currentUser.uid}`, {
        headers,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || '無法取得儲存地點');
      }

      const places = await response.json();
      setSavedPlaces(places);
    } catch (error) {
      console.error('獲取儲存地點失敗:', error);
      setMapError('無法獲取 Google Maps 儲存地點，請確認 Google API 權限或後端設定。');
    }
  };

  // 將儲存地點加入到我們的店家列表
  const addSavedPlaceToShops = async (place: Shop) => {
    try {
      const response = await fetch('http://localhost:8000/add-shop', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: place.name,
          lat: place.lat,
          lng: place.lng,
          description: place.description || '',
          type: place.type || '其他',
          rating: place.rating || 0,
          hours: place.hours || ''
        })
      });
      
      if (response.ok) {
        // 重新獲取店家列表
        if (userLocation) {
          fetchNearbyShops(userLocation);
        }
        alert('已成功加入店家列表！');
      }
    } catch (error) {
      console.error('加入店家失敗:', error);
      alert('加入店家失敗，請重試。');
    }
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <div className="header-section">
          <h1 className="app-title">🍜 個人美食地圖</h1>
          <div className="auth-section">
            {user ? (
              <div className="user-info">
                <span>歡迎，{user.displayName}</span>
                <button className="auth-btn logout-btn" onClick={signOutUser}>
                  登出
                </button>
                <button 
                  className="auth-btn saved-places-btn" 
                  onClick={() => setShowSavedPlaces(!showSavedPlaces)}
                >
                  {showSavedPlaces ? '隱藏' : '顯示'} 我的儲存地點
                </button>
              </div>
            ) : (
              <button className="auth-btn login-btn" onClick={signInWithGoogle}>
                🔐 登入 Google 帳號
              </button>
            )}
          </div>
        </div>

        {userLocation ? (
          <>
            <div className="status-row">
              <span className="status-item">
                📍 位置：{userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
              </span>
              <span className="status-item">
                🏪 店家數：{filteredShops.length}
              </span>
            </div>

            {/* 儲存地點區域 */}
            {user && showSavedPlaces && savedPlaces.length > 0 && (
              <div className="saved-places-section">
                <h2>📌 我的 Google Maps 儲存地點</h2>
                <div className="saved-places-list">
                  {savedPlaces.map((place, index) => (
                    <div className="saved-place-card" key={index}>
                      <div className="place-info">
                        <h3>{place.name}</h3>
                        <p>{place.description || '無描述'}</p>
                      </div>
                      <button 
                        className="add-to-shops-btn"
                        onClick={() => addSavedPlaceToShops(place)}
                      >
                        ➕ 加入店家列表
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="map-frame" id="map"></div>
            {mapError && <p className="error-text">⚠️ {mapError}</p>}

            <div className="filter-panel">
              <div className="filter-group">
                <label>搜尋範圍：</label>
                <input 
                  type="range" 
                  min="1" 
                  max="20" 
                  value={searchRadius}
                  onChange={(e) => handleSearchRadiusChange(Number(e.target.value))}
                  className="slider"
                />
                <span>{searchRadius} km</span>
              </div>

              <div className="filter-group">
                <label>食物類型：</label>
                <div className="cuisine-buttons">
                  {cuisineTypes.map(type => (
                    <button
                      key={type}
                      className={`cuisine-btn ${selectedType === type ? 'active' : ''}`}
                      onClick={() => setSelectedType(type)}
                    >
                      {type === 'all' ? '全部' : type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <label>最低評分：</label>
                <select 
                  value={minRating} 
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="rating-select"
                >
                  <option value={0}>全部評分</option>
                  <option value={3}>⭐ 3星以上</option>
                  <option value={4}>⭐ 4星以上</option>
                  <option value={5}>⭐ 5星</option>
                </select>
              </div>
            </div>

            <div className="shop-section">
              <h2>附近寶藏店家</h2>

              <div className="carousel-wrapper">
                <button className="carousel-control prev" onClick={prevCarouselShop} aria-label="上一家店家">⟵</button>

                <div className="carousel-track">
                  {filteredShops.map((shop, index) => (
                    <div key={shop.id || index} className={`carousel-card ${index === currentShopIndex ? 'active' : ''}`}>
                      <h3>{shop.name}</h3>
                      <p>{shop.type ? `🍱 ${shop.type}` : '⋯'}</p>
                      <p>{shop.distance ? `📍 ${shop.distance.toFixed(2)} km` : '距離未知'}</p>
                      <p>{shop.rating ? `⭐ ${shop.rating}` : '暫無評分'}</p>
                      <button className="nav-btn" onClick={() => openNavigation(shop)}>
                        🚗 導航
                      </button>
                    </div>
                  ))}
                </div>

                <button className="carousel-control next" onClick={nextCarouselShop} aria-label="下一家店家">⟶</button>
              </div>

              <p className="carousel-indicator">
                {filteredShops.length > 0 ? `${currentShopIndex + 1} / ${filteredShops.length}` : '目前無店家'}
              </p>

              {filteredShops.length === 0 ? (
                <p className="loading">目前沒有符合條件的店家，請調整篩選條件。</p>
              ) : (
                <ul className="shop-list">
                  {filteredShops.map((shop, index) => (
                    <li className="shop-card" key={shop.id || index}>
                      <div className="shop-header">
                        <h3>{shop.name}</h3>
                        {shop.rating && <span className="rating-badge">⭐ {shop.rating}</span>}
                      </div>
                      {shop.type && <p className="shop-type">🍱 {shop.type}</p>}
                      <p className="shop-distance">📍 距離：{shop.distance?.toFixed(2)} km</p>
                      {shop.hours && <p className="shop-hours">🕐 {shop.hours}</p>}
                      {shop.description && <p className="shop-desc">{shop.description}</p>}
                      <button 
                        className="nav-btn"
                        onClick={() => openNavigation(shop)}
                      >
                        🚗 導航
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        ) : (
          <p className="loading">📍 獲取位置中...</p>
        )}
      </div>
    </div>
  );
};

export default App;