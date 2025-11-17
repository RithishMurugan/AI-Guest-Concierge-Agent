# Wedding Website with AI Guest Concierge Chatbot

A beautiful, modern wedding website for Priya & Arjun featuring an integrated AI-powered guest concierge chatbot named **Virat**. The chatbot provides 24/7 assistance to wedding guests, answering questions about the event schedule, venue details, travel information, RSVP, and more.

## 🎯 Purpose

This wedding website serves as a comprehensive information hub for guests, featuring:

- **Event Information**: Detailed schedules for all wedding events (Mehendi, Sangeet, Ceremony, Reception, etc.)
- **Travel & Accommodation**: Travel guidance and venue information
- **RSVP Management**: Guest response system
- **Photo Gallery**: Beautiful memories and moments
- **Registry**: Gift registry information
- **FAQ Section**: Common questions and answers
- **AI Guest Concierge**: An intelligent chatbot assistant that helps guests 24/7

## 🤖 Guest Concierge Chatbot

### Overview

The website features an AI-powered chatbot named **Virat** that serves as a virtual guest concierge. The chatbot is built using the [n8n Chat Widget](https://www.n8n.io/) and provides instant, personalized assistance to wedding guests.

### Key Features

- **24/7 Availability**: Guests can get help at any time, day or night
- **Instant Responses**: Quick answers to common questions about:
  - Event schedules and timings
  - Venue locations and directions
  - Dress code and attire guidelines
  - Travel and accommodation recommendations
  - RSVP information
  - Registry details
  - General wedding information
- **Natural Language Processing**: Understands questions in conversational language
- **Multi-page Integration**: Available on all pages of the website for easy access
- **User-Friendly Interface**: Clean, modern chat interface that matches the wedding theme

### Technical Implementation

The chatbot is implemented using the n8n Chat Widget (ESM module) and connects to a webhook endpoint that processes guest queries:

```javascript
import { createChat } from "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js";

createChat({
  webhookUrl: "https://eallianceai.app.n8n.cloud/webhook/[webhook-id]/chat",
  initialMessages: [
    "Hi there! 👋",
    "My name is Virat. How can I assist you today?",
  ],
  i18n: {
    en: {
      title: "Hi there! 👋",
      subtitle: "Start a chat. We're here to help you 24/7.",
      inputPlaceholder: "Type your question.",
    },
  },
});
```

### Benefits for Guests

1. **Convenience**: No need to search through multiple pages for information
2. **Efficiency**: Instant answers without waiting for email responses
3. **Accessibility**: Available on all devices and pages
4. **Personalization**: Tailored responses based on guest queries
5. **Reduced Burden**: Frees up the couple from answering repetitive questions

### Benefits for the Couple

1. **Time Savings**: Automates responses to common guest questions
2. **Better Guest Experience**: Ensures guests always have access to information
3. **Professional Touch**: Modern, tech-savvy approach to wedding planning
4. **Scalability**: Handles multiple guest inquiries simultaneously
5. **Analytics**: Can track common questions and improve information availability

## 📁 Project Structure

```
wedding_site_chatfixed/
├── index.html          # Home page with event details
├── story.html          # Couple's love story
├── photos.html         # Photo gallery
├── faq.html            # Frequently asked questions
├── travel.html         # Travel and accommodation information
├── registry.html       # Gift registry
├── rsvp.html           # RSVP page
├── events.html         # Detailed event schedule
├── assets/
│   ├── styles.css      # Main stylesheet
│   ├── styles.min.css  # Minified stylesheet
│   ├── common.js       # Shared JavaScript functions
│   └── wed.jpg         # Wedding image
├── photos/             # Photo gallery images
│   └── *.webp
├── netlify.toml        # Netlify deployment configuration
└── README.md           # This file
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A web server (for local development) or hosting service (for production)

### Local Development

1. **Clone or download this repository**

2. **Start a local web server** (choose one method):

   **Using Python:**
   ```bash
   python -m http.server 8000
   ```

   **Using Node.js:**
   ```bash
   npx http-server -p 8000
   ```

   **Using PHP:**
   ```bash
   php -S localhost:8000
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:8000
   ```

### Deployment

The site is configured for deployment on **Netlify**:

1. Push your code to a Git repository
2. Connect your repository to Netlify
3. The `netlify.toml` file will automatically configure:
   - Build settings
   - Redirect rules for SPA routing
   - Environment variables

Alternatively, you can deploy to any static hosting service:
- GitHub Pages
- Vercel
- AWS S3 + CloudFront
- Any web hosting service

## 🎨 Features

### Design

- **Modern, Elegant UI**: Beautiful gradient designs and smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Wedding Theme**: Custom color palette with romantic accents
- **Smooth Animations**: Scroll-triggered animations and floating heart effects
- **Accessibility**: Semantic HTML and ARIA labels

### Pages

1. **Home (index.html)**: Welcome message, couple image, event schedule overview
2. **Our Story (story.html)**: Timeline of the couple's relationship
3. **Photos (photos.html)**: Beautiful photo gallery
4. **FAQ (faq.html)**: Common questions and answers
5. **Travel (travel.html)**: Travel information, accommodations, and directions
6. **Registry (registry.html)**: Gift registry with filtering options
7. **RSVP (rsvp.html)**: Guest response form
8. **Events (events.html)**: Detailed event schedule

### Interactive Elements

- **Chatbot Widget**: Available on all pages via n8n Chat integration
- **RSVP Modal**: Popup form for guest responses
- **Photo Gallery**: Responsive image grid
- **Registry Filters**: Category and price filtering
- **Smooth Scrolling**: Enhanced navigation experience
- **Reveal Animations**: Elements fade in as you scroll

## 🔧 Configuration

### Chatbot Setup

To configure the chatbot with your own n8n webhook:

1. Set up an n8n workflow with a webhook trigger
2. Configure your AI/LLM integration (OpenAI, Anthropic, etc.)
3. Update the `webhookUrl` in all HTML files:
   ```javascript
   webhookUrl: "https://your-n8n-instance.com/webhook/[your-webhook-id]/chat"
   ```

### Customization

- **Colors**: Edit CSS variables in `assets/styles.css`:
  ```css
  :root {
    --accent: #d4a574;
    --accent-2: #c8a2c8;
    --bg: #faf8ff;
    /* ... */
  }
  ```

- **Content**: Edit HTML files directly to update text, images, and information
- **Images**: Replace images in the `photos/` directory and update references

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)**: Interactive functionality
- **n8n Chat Widget**: AI chatbot integration
- **Google Fonts**: Playfair Display, Inter, Dancing Script, Cormorant Garamond

## 📝 License

This project is created for personal use. All rights reserved.

## 👥 Credits

- **Couple**: Priya & Arjun
- **Wedding Date**: Sunday, September 21, 2025
- **Location**: Chicago, IL
- **Chatbot**: Virat (AI Guest Concierge)
- **Created by**: Rithish Murugan

## 🤝 Contributing

This is a personal wedding website. For questions or suggestions, please contact the couple directly.

## 📧 Contact

- **Email**: priyaandarjun2025@gmail.com
- **WhatsApp**: +1 (781) 583-3326
- **Chatbot**: Available 24/7 on the website

---



