//Config base de la página
document.body.style.margin = '0'
document.body.style.background = '#0f172a'          
document.body.style.color = '#e2e8f0'
document.body.style.fontFamily = 'system-ui, -apple-system, Segoe UI, Roboto, Arial'

//contenedor central
const main = document.createElement('main')
main.style.maxWidth = '1100px'
main.style.margin = '0 auto'
main.style.padding = '64px 24px'
document.body.appendChild(main)

//Hero (título y subtítulo)
function createHero(title, subtitle) {
  const hero = document.createElement('header')
  hero.style.textAlign = 'center'
  hero.style.marginBottom = '28px'

  const h1 = document.createElement('h1')
  h1.textContent = title
  h1.style.fontSize = '48px'
  h1.style.lineHeight = '1.1'
  h1.style.margin = '0 0 10px 0'
  h1.style.letterSpacing = '0.2px'
  h1.style.fontWeight = '800'
  h1.style.color = '#ffffff'

  const h2 = document.createElement('p')
  h2.textContent = subtitle
  h2.style.margin = '0'
  h2.style.opacity = '0.8'
  h2.style.fontSize = '16px'

  hero.appendChild(h1)
  hero.appendChild(h2)
  return hero
}

main.appendChild(
  createHero(
    'Quality feedbacks for your SaaS products',
    'The blocks & components you need'
  )
)

//Sección de tarjetas
const section = document.createElement('section')
section.style.width = '900px'
section.style.maxWidth = '100%'
section.style.margin = '36px auto 80px'
section.style.display = 'flex'
section.style.justifyContent = 'space-between'
section.style.gap = '24px'
main.appendChild(section)

//Creador de tarjeta
function createCard({ icon, iconBg = '#f1f5f9', title, description, imageUrl }) {
  const card = document.createElement('article')
  card.style.flex = '1'
  card.style.background = '#1f2937'              
  card.style.borderRadius = '18px'
  card.style.padding = '24px'
  card.style.boxShadow = '0 8px 28px rgba(0,0,0,0.35)'
  card.style.display = 'flex'
  card.style.flexDirection = 'column'
  card.style.gap = '14px'
  card.style.minHeight = '440px'

  //Ícono redondo
  const iconWrap = document.createElement('div')
  iconWrap.style.width = '48px'
  iconWrap.style.height = '48px'
  iconWrap.style.borderRadius = '999px'
  iconWrap.style.background = iconBg
  iconWrap.style.display = 'flex'
  iconWrap.style.alignItems = 'center'
  iconWrap.style.justifyContent = 'center'
  iconWrap.style.fontSize = '24px'
  iconWrap.textContent = icon

  //Título
  const h3 = document.createElement('h3')
  h3.textContent = title
  h3.style.margin = '4px 0 0'
  h3.style.fontSize = '20px'
  h3.style.color = '#ffffff'

  //Descripción
  const p = document.createElement('p')
  p.textContent = description
  p.style.margin = '0'
  p.style.fontSize = '14px'
  p.style.color = '#cbd5e1'
  p.style.lineHeight = '1.5'

  //Imagen inferior
  const img = document.createElement('img')
  img.src = imageUrl
  img.alt = title
  img.style.width = '100%'
  img.style.height = '180px'
  img.style.objectFit = 'cover'
  img.style.borderRadius = '12px'
  img.style.marginTop = 'auto'

  //Ensamble
  card.appendChild(iconWrap)
  card.appendChild(h3)
  card.appendChild(p)
  card.appendChild(img)
  return card
}

//Tarjetas
const card1 = createCard({
  icon: '🖐️',
  iconBg: '#fde68a',
  title: 'Collect Feedback at Multiple Touchpoints',
  description: 'Provide a comprehensive understanding of the customer experience.',
  imageUrl: './resources/photo_2.png'
})

const card2 = createCard({
  icon: '📘',
  iconBg: '#c7d2fe',
  title: 'Ask Targeted and Specific Questions',
  description: 'Avoid vague or open-ended questions that may not yield actionable insights.',
  imageUrl: './resources/photo_1.png'
})

const card3 = createCard({
  icon: '💬',
  iconBg: '#fbcfe8',
  title: 'Prioritize and Respond to Feedback',
  description: "Communicate the changes or improvements you've made in response to their feedback.",
  imageUrl: './resources/photo_3.png'
})

section.appendChild(card1)
section.appendChild(card2)
section.appendChild(card3)
