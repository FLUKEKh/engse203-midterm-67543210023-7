import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

function MealDetailPage() {
  const { mealId } = useParams()
  
  // State สำหรับเก็บข้อมูล
  const [meal, setMeal] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  console.log('Meal ID จาก URL:', mealId)

  // useEffect สำหรับดึงข้อมูล
  useEffect(() => {
    const fetchMealDetails = async () => {
      setIsLoading(true)
      setError(null)

      try {
        console.log('กำลังดึงข้อมูลสำหรับ Meal ID:', mealId)
        
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
        const data = await response.json()

        console.log('ข้อมูลที่ได้จาก API:', data)

        if (data.meals && data.meals.length > 0) {
          setMeal(data.meals[0])
        } else {
          setError('ไม่พบข้อมูลอาหารที่คุณต้องการ')
        }
      } catch (err) {
        console.error('เกิดข้อผิดพลาดในการดึงข้อมูล:', err)
        setError('เกิดข้อผิดพลาดในการโหลดข้อมูล กรุณาลองใหม่อีกครั้ง')
      } finally {
        setIsLoading(false)
      }
    }

    if (mealId) {
      fetchMealDetails()
    }
  }, [mealId])

  // แสดง Loading State
  if (isLoading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <Link to="/" style={{ display: 'block', marginBottom: '2rem' }}>
          ← กลับไปหน้าค้นหา
        </Link>
        <div className="status-message">กำลังโหลดรายละเอียดอาหาร...</div>
      </div>
    )
  }

  // แสดง Error State
  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <Link to="/" style={{ display: 'block', marginBottom: '2rem' }}>
          ← กลับไปหน้าค้นหา
        </Link>
        <div className="status-message" style={{ color: 'red' }}>{error}</div>
      </div>
    )
  }

  // แสดง Not Found
  if (!meal) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <Link to="/" style={{ display: 'block', marginBottom: '2rem' }}>
          ← กลับไปหน้าค้นหา
        </Link>
        <div className="status-message">ไม่พบข้อมูลอาหาร</div>
      </div>
    )
  }

  // แสดงรายละเอียดอาหาร (พื้นฐาน)
  return (
    <div style={{ padding: '2rem' }}>
      <Link to="/" className="back-button" style={{ 
        display: 'inline-block',
        marginBottom: '2rem',
        padding: '0.5rem 1rem',
        backgroundColor: '#6c757d',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '5px'
      }}>
        ← กลับไปหน้าค้นหา
      </Link>

      <div className="meal-details-content">
        <div className="meal-header">
          <div>
            <img 
              src={meal.strMealThumb} 
              alt={meal.strMeal}
              style={{ 
                width: '100%', 
                maxWidth: '400px', 
                borderRadius: '10px' 
              }}
            />
          </div>
          <div>
            <h1>{meal.strMeal}</h1>
            {meal.strCategory && <p><strong>หมวดหมู่:</strong> {meal.strCategory}</p>}
            {meal.strArea && <p><strong>ประเทศ:</strong> {meal.strArea}</p>}
            {meal.strTags && <p><strong>แท็ก:</strong> {meal.strTags}</p>}
          </div>
        </div>

        {/* ส่วนผสมและวิธีทำจะเพิ่มในข้อ 2.4 */}
        <div style={{ marginTop: '2rem' }}>
          <h3>🔧 กำลังพัฒนาต่อในข้อ 2.4...</h3>
          <p>✅ URL Parameters ทำงานแล้ว</p>
          <p>✅ API Fetch ทำงานแล้ว</p>
          <p>⏳ รอทำส่วนผสมและวิธีทำ</p>
        </div>
      </div>
    </div>
  )
}

export default MealDetailPage