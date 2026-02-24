import { useState, useEffect } from 'react';
import './ProductGrid.css';

function ProductGrid() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3); // แสดง 3 items ต่อครั้ง (Desktop)

  useEffect(() => {
    fetchCollections();
    
    // ตรวจสอบขนาดหน้าจอและกำหนด itemsPerPage
    const handleResize = () => {
      if (window.innerWidth <= 480) {
        setItemsPerPage(1); // Mobile: 1 item
      } else if (window.innerWidth <= 768) {
        setItemsPerPage(2); // Tablet: 2 items
      } else {
        setItemsPerPage(3); // Desktop: 3 items
      }
    };

    handleResize(); // เรียกครั้งแรก
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const fetchCollections = async () => {
    try {
      setLoading(true);
      // ดึงข้อมูลจาก mock.shop API โดยใช้ POST request
      const query = `
        {
          collections(first: 10) {
            edges {
              cursor
              node {
                id
                handle
                title
                description
                image {
                  id
                  url
                }
              }
            }
          }
        }
      `;
      
      const request = await fetch('https://mock.shop/api', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });
      
      if (!request.ok) {
        throw new Error('ไม่สามารถดึงข้อมูลได้');
      }
      
      const response = await request.json();
      console.log('ข้อมูลที่ได้จาก API:', response);
      
      // ตรวจสอบว่ามี errors หรือไม่
      if (response.errors && response.errors.length > 0) {
        throw new Error(response.errors[0].message);
      }
      
      // ดึงข้อมูล collections จาก response
      const collectionsData = response.data?.collections?.edges || [];
      setCollections(collectionsData);
      setError(null);
    } catch (err) {
      console.error('เกิดข้อผิดพลาด:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ฟังก์ชันเลื่อนไปดูสินค้าก่อนหน้า
  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => {
      const newIndex = prevIndex - itemsPerPage;
      return newIndex < 0 ? Math.max(0, collections.length - itemsPerPage) : newIndex;
    });
  };

  // ฟังก์ชันเลื่อนไปดูสินค้าถัดไป
  const handleNext = () => {
    setCurrentIndex((prevIndex) => {
      const newIndex = prevIndex + itemsPerPage;
      return newIndex >= collections.length ? 0 : newIndex;
    });
  };

  // คำนวณ items ที่จะแสดง
  const getVisibleItems = () => {
    const visibleItems = [];
    for (let i = 0; i < itemsPerPage; i++) {
      const index = (currentIndex + i) % collections.length;
      visibleItems.push(collections[index]);
    }
    return visibleItems;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">เกิดข้อผิดพลาด: {error}</p>
        <button onClick={fetchCollections} className="retry-button">
          ลองใหม่
        </button>
      </div>
    );
  }

  return (
    <div className="product-grid-container">
      <h2 className="grid-title">รายการสินค้า ({collections.length})</h2>
      
      {collections.length === 0 ? (
        <p className="no-data">ไม่พบข้อมูลสินค้า</p>
      ) : (
        <div className="carousel-container">
          <button 
            className="carousel-button carousel-button-prev" 
            onClick={handlePrevious}
            disabled={collections.length <= itemsPerPage}
          >
            ‹
          </button>
          
          <div className="product-grid">
            {getVisibleItems().map((edge) => {
              if (!edge) return null;
              const collection = edge.node;
              return (
                <div key={collection.id} className="product-card">
                  {collection.image && (
                    <div className="product-image-container">
                      <img 
                        src={collection.image.url} 
                        alt={collection.title}
                        className="product-image"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="product-info">
                    <h3 className="product-title">{collection.title}</h3>
                    {collection.description && collection.description.trim() !== '' && (
                      <p className="product-description">
                        {collection.description.length > 100 
                          ? `${collection.description.substring(0, 100)}...` 
                          : collection.description}
                      </p>
                    )}
                    <button className="view-button">
                      ดูรายละเอียด
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          
          <button 
            className="carousel-button carousel-button-next" 
            onClick={handleNext}
            disabled={collections.length <= itemsPerPage}
          >
            ›
          </button>
        </div>
      )}
      
      {/* Carousel Indicators */}
      {collections.length > itemsPerPage && (
        <div className="carousel-indicators">
          {Array.from({ length: Math.ceil(collections.length / itemsPerPage) }).map((_, index) => (
            <button
              key={index}
              className={`carousel-indicator ${Math.floor(currentIndex / itemsPerPage) === index ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index * itemsPerPage)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductGrid;
