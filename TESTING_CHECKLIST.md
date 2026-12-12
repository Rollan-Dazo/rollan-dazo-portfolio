# Portfolio Testing Checklist

## 🧪 Visual Testing Guide

### **Initial Load Test**

#### Hero Section (Must Animate On Load)
- [ ] `[ INTRO ]` label fades in from right
- [ ] Horizontal line expands
- [ ] Name headline fades up
- [ ] Tagline appears
- [ ] Location/metadata shows
- [ ] Status indicator pulses (green dot)
- [ ] CTA buttons fade up
- [ ] Monogram card scales in
- [ ] Stat cards appear
- [ ] Scroll indicator bounces gently

**Expected: Staggered, choreographed entrance over ~1 second**

---

### **Scroll Animation Test**

#### About Section
- [ ] Section label fades from right when scrolling into view
- [ ] Heading and description fade up
- [ ] Focus area cards appear with stagger
- [ ] Detail cards fade up

#### Skills Section
- [ ] Section label animates in
- [ ] Each skill category appears progressively
- [ ] Technology tags stagger within each category

#### Projects Section
- [ ] Section header fades in
- [ ] PUPTAS project animates as single unit
- [ ] DiskCare project animates
- [ ] Additional projects grid uses stagger animation
- [ ] Each small card appears one after another

#### Education Section
- [ ] Timeline and content fade up together

#### Contact Section
- [ ] Contact cards animate in
- [ ] Location info appears

**Expected: Smooth reveals as you scroll down, NOT all visible immediately**

---

### **Light Mode Testing**

#### Navigation
- [ ] Logo `[RD]` is dark text
- [ ] Brackets are emerald (#237A57)
- [ ] Nav links are dark, hover shows emerald
- [ ] Moon icon is visible
- [ ] Mobile menu button visible

#### Hero
- [ ] Background is cream (#F7F7F2)
- [ ] Name is dark charcoal (#202522)
- [ ] Tagline is muted gray (#737B75)
- [ ] Metadata text visible
- [ ] Green status indicator visible
- [ ] "View Projects" button: emerald bg, light text
- [ ] "Get in Touch" button: dark border, dark text
- [ ] Monogram card has light background
- [ ] `RD` text is dark
- [ ] Stat cards visible

#### About
- [ ] Heading gradient emerald
- [ ] Body text readable
- [ ] Focus cards have white backgrounds
- [ ] Icons are emerald
- [ ] All text contrasted

#### Skills
- [ ] Section has white surface background
- [ ] Category icons emerald
- [ ] Skill tags have borders and are readable
- [ ] Hover shows emerald border glow

#### Projects
- [ ] PUPTAS visual: light gradient with emerald accent
- [ ] DiskCare visual: dark gradient (inverted)
- [ ] Technology tags: light emerald background, emerald text
- [ ] All buttons visible and contrasted
- [ ] Project cards have borders

#### Education & Contact
- [ ] Timeline border is emerald
- [ ] All cards visible
- [ ] All text readable
- [ ] Icons emerald

#### Footer
- [ ] Background white
- [ ] Text visible
- [ ] Social icons visible, hover emerald

---

### **Dark Mode Testing**

#### Navigation
- [ ] Logo `[RD]` is light text
- [ ] Brackets are bright emerald (#69B98B)
- [ ] Nav links are light, hover shows emerald
- [ ] Sun icon is visible and emerald
- [ ] Mobile menu works

#### Hero
- [ ] Background is dark (#111512)
- [ ] Name is light (#E9EEE9)
- [ ] Tagline is light gray (#A0AAA2)
- [ ] All metadata visible
- [ ] Green status indicator bright
- [ ] "View Projects" button: bright emerald bg
- [ ] "Get in Touch" button: light border, light text
- [ ] Monogram card visible
- [ ] `RD` text light
- [ ] Stat cards visible

#### All Sections
- [ ] All headings readable (light)
- [ ] All body text readable (light gray)
- [ ] All borders visible but subtle
- [ ] All cards visible
- [ ] All icons visible
- [ ] All buttons contrasted
- [ ] No invisible elements
- [ ] No white text on white
- [ ] No dark text on dark

---

### **Theme Toggle Test**

- [ ] Click Moon icon → switches to dark mode instantly
- [ ] All sections update together
- [ ] No flash or delay
- [ ] Icon changes to Sun
- [ ] Click Sun icon → switches to light mode
- [ ] Everything updates smoothly
- [ ] Icon changes to Moon
- [ ] Reload page → theme persists
- [ ] Clear localStorage → respects system preference

---

### **Interaction Testing**

#### Hover States
- [ ] Nav links: underline animation
- [ ] Logo: brackets scale, letters spread
- [ ] Theme toggle: scale effect
- [ ] All buttons: translate up + shadow
- [ ] Project cards: lift effect + border color
- [ ] Skill tags: lift + emerald border
- [ ] Focus cards: lift effect
- [ ] Contact cards: lift + emerald border
- [ ] Footer links: color change to emerald

#### Focus States (Tab Navigation)
- [ ] All links have emerald outline on focus
- [ ] All buttons have emerald outline
- [ ] Tab order is logical
- [ ] No invisible focused elements

---

### **Responsive Testing**

#### Mobile (< 768px)
- [ ] Hamburger menu appears
- [ ] Theme toggle works
- [ ] Menu opens smoothly
- [ ] All sections stack vertically
- [ ] Text doesn't overflow
- [ ] Buttons are touchable
- [ ] No horizontal scroll
- [ ] Typography scales down
- [ ] Monogram card visible
- [ ] Project layouts stack

#### Tablet (768px - 1024px)
- [ ] Grid layouts adjust
- [ ] Proper spacing maintained
- [ ] All content readable

#### Desktop (> 1024px)
- [ ] Full navigation bar
- [ ] 12-column grid layouts
- [ ] Section labels sticky
- [ ] Generous spacing
- [ ] Large typography

---

### **Performance Testing**

- [ ] Page loads quickly
- [ ] Animations are smooth (60fps)
- [ ] No janky scrolling
- [ ] No layout shifts
- [ ] Theme toggle instant
- [ ] No console errors
- [ ] No console warnings

---

### **Accessibility Testing**

#### Reduced Motion
- [ ] Enable "Reduce motion" in OS settings
- [ ] Reload page
- [ ] All content visible immediately
- [ ] No animations play
- [ ] Everything still functional

#### Keyboard Navigation
- [ ] Tab through all interactive elements
- [ ] Focus indicators visible
- [ ] Skip links work (if added)
- [ ] All buttons accessible

#### Screen Reader (Optional)
- [ ] ARIA labels present
- [ ] Alt text on icons
- [ ] Semantic HTML structure

---

### **Browser Testing**

#### Chrome/Edge
- [ ] All features work
- [ ] Animations smooth
- [ ] Theme system works

#### Firefox
- [ ] All features work
- [ ] Animations smooth
- [ ] Theme system works

#### Safari (if available)
- [ ] All features work
- [ ] Backdrop blur works
- [ ] Theme system works

---

## ✅ Final Sign-Off

After completing all tests:

**Light Mode:**
- [ ] All sections visible
- [ ] All text readable
- [ ] All interactions work
- [ ] No visibility issues

**Dark Mode:**
- [ ] All sections visible
- [ ] All text readable
- [ ] All interactions work
- [ ] No visibility issues

**Animations:**
- [ ] Hero choreography works
- [ ] Scroll reveals work
- [ ] Stagger effects work
- [ ] Reduced motion respected

**Responsiveness:**
- [ ] Mobile layout works
- [ ] Tablet layout works
- [ ] Desktop layout works

**Performance:**
- [ ] No lag or jank
- [ ] Fast load time
- [ ] Smooth animations

---

## 🐛 Common Issues & Fixes

### Animations Not Working
- Clear browser cache
- Hard reload (Ctrl+Shift+R)
- Check console for errors
- Verify `data-animate` attributes present

### Theme Not Persisting
- Check localStorage in DevTools
- Verify theme script in index.html
- Clear localStorage and test again

### Mobile Menu Not Opening
- Check if JavaScript is enabled
- Verify no console errors
- Test click event

### Text Not Visible
- Check if CSS variables are defined
- Verify theme class on `<html>`
- Inspect element to see computed styles

---

**Testing Complete When:**
✅ All checkboxes marked
✅ No visibility issues found
✅ All animations smooth
✅ Both themes perfect
✅ All devices tested

**Result: Production Ready** 🚀
