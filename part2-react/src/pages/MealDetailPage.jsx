import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

// เพิ่มใน MealDetailPage.jsx (ก่อน function MealDetailPage)
function processMealIngredients(meal) {
    const ingredients = []

    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`]
        const measure = meal[`strMeasure${i}`]

        if (ingredient && ingredient.trim() !== '') {
            if (measure && measure.trim() !== '') {
                ingredients.push(`${measure.trim()} ${ingredient.trim()}`)
            } else {
                ingredients.push(ingredient.trim())
            }
        }
    }

    return ingredients
}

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

    if (isLoading) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <Link to="/" style={{ display: 'block', marginBottom: '2rem' }}>
                    ← กลับไปหน้าค้นหา
                </Link>
                <div className="loading-spinner"></div>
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

                    {/* ส่วนผสม */}
                    <div style={{ margin: '2rem 0' }}>
                        <h2>🥘 ส่วนผสม</h2>
                        <div className="ingredients-section">
                            {(() => {
                                const ingredients = processMealIngredients(meal)
                                return (
                                    <ul className="ingredients-list">
                                        {ingredients.map((ingredient, index) => (
                                            <li key={index}>{ingredient}</li>
                                        ))}
                                    </ul>
                                )
                            })()}
                        </div>
                    </div>

                    {/* วิธีทำ */}
                    <div style={{ margin: '2rem 0' }}>
                        <h2>👨‍🍳 วิธีทำ</h2>
                        <div className="instructions-section">
                            <div className="instructions-text">
                                {meal.strInstructions || 'ไม่มีข้อมูลวิธีทำ'}
                            </div>
                        </div>
                    </div>

                    {/* วิดีโอ (ถ้ามี) */}
                    {meal.strYoutube && (
                        <div style={{ margin: '2rem 0' }}>
                            <h2>📺 วิดีโอการทำ</h2>
                            <a
                                href={meal.strYoutube}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="video-link"
                                style={{
                                    display: 'inline-block',
                                    backgroundColor: '#dc3545',
                                    color: 'white',
                                    padding: '0.75rem 1.5rem',
                                    textDecoration: 'none',
                                    borderRadius: '5px',
                                    marginTop: '1rem'
                                }}
                            >
                                ดูวิดีโอใน YouTube
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div >
    )
}

export default MealDetailPage

