# คำอธิบายการทำงานของ Product Grid

## ภาพรวม (Overview)
โค้ดนี้สร้างหน้าเว็บแสดงรายการสินค้า (Collections) ที่ดึงมาจาก mock.shop API และแสดงในรูปแบบ Grid Layout ที่รองรับ Responsive Design

## ส่วนประกอบหลัก (Main Components)

### 1. ProductGrid Component (`src/ProductGrid.jsx`)
Component หลักที่ทำหน้าที่:
- ดึงข้อมูลจาก API
- จัดการสถานะ (State Management)
- แสดงข้อมูลในรูปแบบ Grid

### 2. ProductGrid.css (`src/ProductGrid.css`)
ไฟล์ CSS ที่จัด layout และ styling สำหรับ:
- Grid Layout
- Responsive Design
- Animation และ Transition

### 3. Navbar Component (`src/navbar.jsx`)
Navbar ที่รองรับ Responsive Design พร้อม Hamburger Menu สำหรับมือถือ

## การทำงานของโค้ด (How It Works)

### ขั้นตอนที่ 1: ดึงข้อมูลจาก API (Fetching Data)

```javascript
useEffect(() => {
  fetchCollections();
}, []);
```

**อธิบาย:**
- `useEffect` ทำงานเมื่อ component ถูก render ครั้งแรก
- เรียกฟังก์ชัน `fetchCollections()` เพื่อดึงข้อมูล

### ขั้นตอนที่ 2: ฟังก์ชันดึงข้อมูล (Fetch Function)

```javascript
const fetchCollections = async () => {
  try {
    setLoading(true);
    // ดึงข้อมูลจาก mock.shop API
    const request = await fetch(
      'https://mock.shop/api?query={collections(first:%2010){edges%20{cursor%20node%20{id%20handle%20title%20description%20image%20{id%20url}}}}'
    );
    
    if (!request.ok) {
      throw new Error('ไม่สามารถดึงข้อมูลได้');
    }
    
    const response = await request.json();
    console.log('ข้อมูลที่ได้จาก API:', response);
    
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
```

**อธิบาย:**
1. **try-catch**: จัดการข้อผิดพลาด
2. **setLoading(true)**: ตั้งค่าสถานะเป็นกำลังโหลด
3. **fetch()**: ส่งคำขอไปยัง mock.shop API
4. **request.ok**: ตรวจสอบว่าคำขอสำเร็จหรือไม่
5. **response.json()**: แปลงข้อมูลเป็น JSON
6. **response.data?.collections?.edges**: ดึงข้อมูล collections จาก response
7. **setCollections()**: บันทึกข้อมูลลงใน state
8. **finally**: ตั้งค่า loading เป็น false เสมอ

### ขั้นตอนที่ 3: State Management

```javascript
const [collections, setCollections] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
```

**อธิบาย:**
- `collections`: เก็บข้อมูลสินค้าที่ดึงมาจาก API
- `loading`: บอกสถานะว่ากำลังโหลดข้อมูลหรือไม่
- `error`: เก็บข้อความข้อผิดพลาด (ถ้ามี)

### ขั้นตอนที่ 4: แสดงข้อมูล (Rendering)

```javascript
{collections.map((edge) => {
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
        {collection.description && (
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
```

**อธิบาย:**
- `map()`: วนลูปข้อมูล collections
- `edge.node`: ดึงข้อมูล collection จาก edge
- `key={collection.id}`: ใช้เป็น unique key สำหรับ React
- `loading="lazy"`: โหลดรูปภาพเมื่อจำเป็น (Performance Optimization)
- `substring(0, 100)`: ตัดคำอธิบายให้ไม่เกิน 100 ตัวอักษร

## Grid Layout (CSS Grid)

```css
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  padding: 1rem 0;
}
```

**อธิบาย:**
- `display: grid`: ใช้ CSS Grid Layout
- `repeat(auto-fill, minmax(280px, 1fr))`: สร้างคอลัมน์อัตโนมัติ ขั้นต่ำ 280px
- `auto-fill`: เติมคอลัมน์อัตโนมัติตามพื้นที่
- `minmax(280px, 1fr)`: ขนาดขั้นต่ำ 280px, สูงสุดเท่ากับพื้นที่ว่าง
- `gap: 2rem`: ระยะห่างระหว่าง items

## Responsive Design

```css
@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}
```

**อธิบาย:**
- **Desktop (> 768px)**: แสดงหลายคอลัมน์ (ขั้นต่ำ 280px)
- **Tablet (480px - 768px)**: แสดง 2-3 คอลัมน์ (ขั้นต่ำ 200px)
- **Mobile (< 480px)**: แสดง 1 คอลัมน์

## API Response Structure

```javascript
{
  "data": {
    "collections": {
      "edges": [
        {
          "cursor": "...",
          "node": {
            "id": "...",
            "handle": "...",
            "title": "ชื่อสินค้า",
            "description": "คำอธิบายสินค้า",
            "image": {
              "id": "...",
              "url": "https://..."
            }
          }
        }
      ]
    }
  }
}
```

**อธิบาย:**
- `edges`: Array ของ collections
- `node`: ข้อมูล collection แต่ละตัว
- `cursor`: ใช้สำหรับ pagination (ถ้าต้องการโหลดเพิ่ม)

## การจัดการสถานะต่างๆ (State Handling)

### 1. Loading State
```javascript
if (loading) {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p>กำลังโหลดข้อมูล...</p>
    </div>
  );
}
```
แสดง spinner ขณะโหลดข้อมูล

### 2. Error State
```javascript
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
```
แสดงข้อความผิดพลาดและปุ่มลองใหม่

### 3. Empty State
```javascript
{collections.length === 0 ? (
  <p className="no-data">ไม่พบข้อมูลสินค้า</p>
) : (
  // แสดง grid
)}
```
แสดงข้อความเมื่อไม่มีข้อมูล

## Performance Optimization

### 1. Lazy Loading Images
```javascript
<img loading="lazy" />
```
โหลดรูปภาพเมื่อจำเป็น

### 2. CSS Transitions
```css
.product-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
```
ใช้ CSS transitions แทน JavaScript animations

### 3. Conditional Rendering
```javascript
{collection.image && (
  <img src={collection.image.url} />
)}
```
แสดง element เฉพาะเมื่อมีข้อมูล

## การใช้งาน (Usage)

1. **Import Component**:
```javascript
import ProductGrid from './ProductGrid';
```

2. **ใช้ใน App**:
```javascript
<ProductGrid />
```

3. **เรียกใช้ Navbar**:
```javascript
import Navbar from './navbar';
<Navbar />
<ProductGrid />
```

## การแก้ไขปัญหา (Troubleshooting)

### ปัญหา: Navbar ไม่เต็มหน้าจอ
**สาเหตุ**: Default margin ของ html/body
**วิธีแก้**: เพิ่ม CSS reset ใน `src/index.css`
```css
*, *::before, *::after {
  box-sizing: border-box;
}
html, body {
  margin: 0;
  padding: 0;
}
```

### ปัญหา: ข้อมูลไม่แสดง
**สาเหตุ**: API ไม่ตอบสนองหรือข้อมูลผิดรูปแบบ
**วิธีแก้**: ตรวจสอบ console.log และ network tab

### ปัญหา: Grid ไม่ Responsive
**สาเหตุ**: CSS media query ไม่ถูกต้อง
**วิธีแก้**: ตรวจสอบ breakpoints ใน ProductGrid.css

## ข้อดีของการใช้ CSS Grid

1. **Flexible**: ปรับขนาดอัตโนมัติตามหน้าจอ
2. **Responsive**: รองรับหลายขนาดหน้าจอ
3. **Easy to Maintain**: โค้ดสั้นและเข้าใจง่าย
4. **Performance**: ไม่ต้องใช้ JavaScript library เพิ่ม

## สรุป (Summary)

โค้ดนี้สาธิตการ:
- ✅ ดึงข้อมูลจาก REST/GraphQL API
- ✅ จัดการ State ด้วย React Hooks
- ✅ แสดงข้อมูลใน Grid Layout
- ✅ รองรับ Responsive Design
- ✅ จัดการ Loading, Error, และ Empty states
- ✅ ปรับแต่ง Performance

## แหล่งเรียนรู้เพิ่มเติม

- [React Hooks Documentation](https://react.dev/reference/react)
- [CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Responsive Web Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
