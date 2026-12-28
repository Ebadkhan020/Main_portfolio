# Ebad Ur Rehman — MERN Portfolio

## Zaroorat
- Node.js 20 ya naya (nodejs.org)
- MongoDB: apne PC par MongoDB Community, ya free MongoDB Atlas (mongodb.com/atlas)

## Chalane ka tareeqa
    npm run install-all     # packages install (internet chahiye)
    npm run setup           # apna admin email, password, MongoDB URI dein
    npm run server          # terminal 1
    npm run client          # terminal 2

Site:  http://localhost:5173
Admin: http://localhost:5173/admin   (menu me link jaan boojh kar nahi rakha)

## Pehli dafa admin me
1. Profile & Links: about, email, LinkedIn, GitHub waghera dalein
2. Projects: apne projects upload karein ("featured" wale Home page par aate hain)

## Online (maslan Render + MongoDB Atlas)
1. Code GitHub par dalein (.env kabhi upload na karein)
2. Render par "Web Service" banayein
   - Build command: npm run build
   - Start command: npm start
3. Environment variables me yeh dalein (apni local server/.env se copy):
   MONGODB_URI (Atlas wala), ADMIN_EMAIL, ADMIN_PASSWORD_HASH, JWT_SECRET, NODE_ENV=production
4. Atlas "Network Access" me hosting ko allow karein

## Kya kahan badlein
- Skills / categories: client/src/data.js
- Home heading: client/src/pages/Home.jsx
- Colors: client/src/styles.css (sab se upar :root)
- Welcome voice ke alfaaz: client/src/lib.js (speakWelcome)
- Admin email/password badalna: dobara "npm run setup"

## Zaroori baatein
- Voice "Enter portfolio" button dabane par chalti hai, kyunke browsers khud se awaaz nahi chalne dete.
- Visitors anonymous hote hain: time, page/project, device, browser, masked IP nazar aata hai, naam nahi.
  Naam/email sirf unka milta hai jo contact form bharte hain.
- Country sirf Cloudflare ya Vercel ke peeche aati hai.
- Visitor record 180 din baad delete ho jata hai.
- Contact messages dashboard me aate hain; email notification nahi aati.
