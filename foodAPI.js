export const getFoods = async()=>{

const res = await fetch(
"https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
)

const data = await res.json()

return data.meals

}