# Valentine Website - Editing Guide

This guide shows you exactly where to edit text and images for your Valentine's website.

## 🎯 **IMPORTANT: ONE FILE TO EDIT EVERYTHING**

**ALL TEXT IS NOW IN ONE PLACE!**

**File:** `app/config/messages.ts`

This single file contains ALL the text for your entire website. No need to hunt through multiple files!

---

## 📝 What You Can Edit

### 1. Hero Section (Opening Screen)

```typescript
hero: {
  firstLine: "God knew what my heart needed",
  secondLine: "before I even whispered the prayer… and He answered with you.",
  transitionText: "There's something on my heart...",
  buttonText: "Continue",
}
```

---

### 2. Intermediate Slides (Before the Question)

You can add as many slides as you want! Each slide appears one after another.

```typescript
slides: [
  {
    message: `Your message here...`,
    buttonText: "There's more...",
  },
  // Copy this format to add more slides:
  // {
  //   message: `Another message...`,
  //   buttonText: "Keep going...",
  // },
]
```

**To add more slides:** Just copy the format above and uncomment or add new slide objects.

---

### 3. Final Slide (Right Before the Question)

This slide has a special **HEART-SHAPED BUTTON** instead of a regular button!

```typescript
finalSlide: {
  message: `Your heartfelt message here...`,
  heartButtonText: "💕",  // This shows as a giant heart button
}
```

---

### 4. The Valentine Question

```typescript
question: {
  text: "Marianna… will you be my Valentine?",
  buttonText: "YES! 💕",
}
```

---

### 5. GIF Popup Messages

These messages appear when she clicks the orbiting GIFs:

```typescript
gifMessages: [
  {
    id: 1,
    title: "Proverbs 31",
    text: "Your message about her faith...",
  },
  // ... add more messages
]
```

---

### 6. GIF Image URLs

```typescript
gifUrls: [
  "https://your-gif-url-1.gif",
  "https://your-gif-url-2.gif",
  // ... add more URLs
]
```

**Tips for finding GIFs:**
- Use [Tenor](https://tenor.com/) or [GIPHY](https://giphy.com/)
- Right-click on a GIF and select "Copy Image Address"
- Paste that URL into the array

---

## 🎨 Fonts

The website uses two beautiful fonts:
- **Pacifico** - Handwritten, playful, and romantic (used for headings and the Valentine question)
- **Quicksand** - Soft, rounded, friendly (used for body text and messages)

To change fonts, edit `app/globals.css` (around line 87-94).

---

## 🎨 Color Theme

If you want to change the pink/purple theme:

**Search for these Tailwind classes throughout the components:**
- `from-pink-500` / `to-purple-600` (buttons)
- `bg-pink-500/10` (glow effects)
- `text-pink-100` (text colors)

Replace with other colors like:
- Blue: `from-blue-500` / `to-cyan-600`
- Red: `from-red-500` / `to-rose-600`
- Green: `from-green-500` / `to-emerald-600`

---

## 🚀 Testing Your Changes

After making edits:
1. Save the file
2. The dev server will automatically reload
3. Refresh your browser to see the changes

---

## 📝 How the Website Flows

1. **Hero Section** - Opening message with word-by-word animation and sparkles
2. **Your Custom Slides** - As many as you want! Each with a message and button
3. **Final Slide** - Special slide with a heart-shaped button (last one before the question)
4. **The Question** - The big Valentine question with letter-by-letter animation
5. **Reactions Page** - Orbiting GIFs around a central heart with floating hearts everywhere

## 🎨 The Heart Button

The slide right before the Valentine question has a special **giant animated heart button** instead of a regular button. This makes the moment more special! You can customize what emoji appears by editing `heartButtonText` in the config.

---

## 💡 Pro Tips

1. **Everything is in one file** - `app/config/messages.ts` - makes editing super easy!
2. **Add as many slides as you want** - Just copy the slide format in the `slides` array
3. All messages are faith-inspired - personalize them to match your relationship
4. The font is "Pacifico" (handwritten/cute) for headings and "Quicksand" for body text
5. The heart button appears on the slide right before the Valentine question - perfect build-up!
6. Keep messages heartfelt and meaningful - emotions matter more than length
7. Use high-quality GIFs (not too large in file size)
8. Test on mobile - the site is fully responsive
9. Each slide has animated sparkles and glowing effects
10. The Valentine question animates letter-by-letter with a glowing gradient
11. The final page has GIFs orbiting around the heart - hover to pause rotation
12. There are 50+ floating hearts animating across the screen for maximum romantic effect

---

## 📚 Example: Adding More Slides

Want to add 3 more slides before the final slide? Here's how:

**In `app/config/messages.ts`:**

```typescript
slides: [
  {
    message: `You remind me of His love in every conversation.
The way you speak life, share your faith, and love Jesus…
It makes my heart wonder if God wrote our story together.`,
    buttonText: "There's more...",
  },
  {
    message: `Every prayer I whisper includes you now.
Not because I have to, but because you've become
a part of the story God is writing in my heart.`,
    buttonText: "Keep reading...",
  },
  {
    message: `They say when you know, you know.
And every time you laugh, every time you share your heart,
I know God has something beautiful planned for us.`,
    buttonText: "One more thing...",
  },
  {
    message: `I love how we can be silly together,
deep together, and worship together.
You make me want to be the man God called me to be.`,
    buttonText: "Almost ready...",
  },
],
```

Just add as many as you want! The website will automatically show them in order.

---

Need help? All editable text is clearly marked in `app/config/messages.ts`
```
