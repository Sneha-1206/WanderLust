# WanderLust 🌍

A full-stack travel listing web application where users can explore travel destinations, create and manage listings, and share their experiences through reviews.

## ✨ Features

- **User Authentication:** Sign up, log in, and log out securely using Passport.js.
- **Listings:** Create, view, edit, and delete travel listings.
- **Image Uploads:** Upload and store listing images using Cloudinary.
- **Reviews:** Add and delete reviews for listings.
- **Authorization:** Only listing owners can edit or delete their listings, and only review authors can delete their reviews.
- **Interactive Maps:** View listing locations and markers using Mapbox.
- **Session Management:** Persistent sessions using MongoDB.
- **Flash Messages:** Display success and error notifications.
- **Responsive UI:** Bootstrap-based interface for different screen sizes.

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- EJS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js

**Other Tools & Services**
- Cloudinary – Image storage
- Mapbox – Geocoding and interactive maps
- Joi – Server-side validation
- Express Session – Session management
- Connect Mongo – MongoDB session storage
- Git & GitHub – Version control

## 📁 Project Structure

```text
fsd_Project/
│
├── controllers/
├── models/
├── routes/
├── views/
│   ├── layouts/
│   ├── listings/
│   ├── users/
│   └── includes/
│
├── public/
│   ├── css/
│   └── js/
│
├── utils/
├── init/
├── app.js
├── middleware.js
├── cloudConfig.js
├── schema.js
├── package.json
└── .gitignore
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sneha-1206/fsd_Project.git
```

### 2. Navigate to the project directory

```bash
cd fsd_Project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret

MAP_TOKEN=your_mapbox_token

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

Replace the placeholder values with your credentials.

### 5. Run the application

```bash
node app.js
```

Open your browser and visit:

```text
http://localhost:8080
```

## 🔐 Security

- Environment variables are used for sensitive credentials.
- Authentication and authorization protect user-specific actions.
- Server-side validation is implemented for listing and review data.
- Session data is stored in MongoDB.

**Note:** Never commit your `.env` file or expose API credentials publicly.

## 👩‍💻 Author

**Sneha Priya Valeru**

GitHub: [Sneha-1206](https://github.com/Sneha-1206)

---

*WanderLust – Explore places, create memories, and share experiences.*
