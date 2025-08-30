# Test Plan and Procedures

**Learning Aim C: Develop and test a website**

## C.P4 & C.P5 - Comprehensive Test Plan

### Test Scope and Objectives

#### Primary Testing Objectives
1. **Functionality**: Verify all features work as specified
2. **Usability**: Ensure intuitive and efficient user experience
3. **Accessibility**: Confirm WCAG 2.2 AA compliance
4. **Performance**: Validate load times and responsiveness
5. **Compatibility**: Test across browsers and devices
6. **Security**: Verify data handling and form security

#### Test Environment Specifications

**Desktop Browsers**:
- Chrome 120+ (Primary)
- Firefox 121+
- Safari 17+ (macOS)
- Edge 120+

**Mobile Devices**:
- iOS Safari (iPhone 12, 14, 15)
- Chrome Mobile (Android 10+)
- Samsung Internet Browser

**Screen Resolutions**:
- Desktop: 1920x1080, 1366x768, 2560x1440
- Tablet: 1024x768, 768x1024
- Mobile: 390x844, 375x667, 360x800

**Accessibility Tools**:
- WAVE Web Accessibility Evaluator
- axe-core Browser Extension
- NVDA Screen Reader
- JAWS Screen Reader
- VoiceOver (macOS/iOS)

---

## Test Cases

| Test ID | Test Area | Test Case Description | Test Steps | Expected Result | Actual Result | Status | Priority | Notes |
|---------|-----------|----------------------|------------|-----------------|---------------|--------|----------|-------|
| TC001 | Navigation | Header navigation links work correctly | 1. Click each nav item<br>2. Verify page loads<br>3. Check active states | All links navigate to correct pages with visual feedback | | | High | Core site navigation |
| TC002 | Navigation | Mobile hamburger menu functions | 1. Resize to mobile<br>2. Click hamburger icon<br>3. Click menu items<br>4. Verify menu closes | Menu opens/closes, links work correctly | | | High | Mobile UX critical |
| TC003 | Accessibility | Skip-to-content link works | 1. Tab from page load<br>2. Press Enter on skip link<br>3. Verify focus moves to main content | Focus moves to main content area | | | High | WCAG compliance |
| TC004 | Accessibility | Keyboard navigation throughout site | 1. Use only Tab/Shift+Tab/Enter/Space<br>2. Navigate all interactive elements<br>3. Verify focus indicators visible | All elements accessible via keyboard with clear focus | | | High | WCAG compliance |
| TC005 | Home Page | Hero section displays correctly | 1. Load homepage<br>2. Verify hero image loads<br>3. Check CTA button functionality<br>4. Test responsive behavior | Hero displays with image, text, working CTA | | | High | First impression |
| TC006 | Home Page | Featured rentals display and link | 1. Scroll to featured section<br>2. Verify 3 rentals display<br>3. Click "Ko'rish" buttons<br>4. Check rental detail pages | 3 rentals shown with working detail links | | | Medium | Content display |
| TC007 | Rentals Page | Filter functionality works | 1. Navigate to rentals<br>2. Apply price filter<br>3. Select city filter<br>4. Check amenity filters<br>5. Verify results update | Filters applied correctly, results filtered | | | High | Core functionality |
| TC008 | Rentals Page | Map shows filtered rentals | 1. Apply filters on rentals page<br>2. Check map markers update<br>3. Click map marker<br>4. Verify rental card highlights | Map reflects filters, markers clickable | | | High | Feature integration |
| TC009 | Rentals Page | Clear filters functionality | 1. Apply multiple filters<br>2. Click "Barchasini tozalash"<br>3. Verify all filters reset<br>4. Check results return to full list | All filters cleared, full results shown | | | Medium | User convenience |
| TC010 | Rentals Page | Active filter badges work | 1. Apply various filters<br>2. Verify badges appear<br>3. Click X on badges<br>4. Check individual filter removal | Badges show active filters, X removes individual filters | | | Medium | User feedback |
| TC011 | Packages Page | Package cards display correctly | 1. Navigate to packages<br>2. Verify 4 packages shown<br>3. Check pricing display<br>4. Verify "Mashhur" badge on medium package | All packages displayed with correct information | | | Medium | Content presentation |
| TC012 | Packages Page | Package selection links work | 1. Click "Tanlash" buttons<br>2. Verify navigation to contact page<br>3. Check package parameter passed<br>4. Verify form pre-population | Contact form opens with package info | | | Medium | Conversion flow |
| TC013 | Contact Page | Contact form validation | 1. Submit empty form<br>2. Fill invalid email<br>3. Test phone validation<br>4. Submit valid form<br>5. Check success message | Proper validation messages, success on valid submission | | | High | Data integrity |
| TC014 | Contact Page | Form submission handling | 1. Fill valid form data<br>2. Submit form<br>3. Verify loading state<br>4. Check success feedback<br>5. Confirm form reset | Form submits, shows feedback, resets properly | | | High | User feedback |
| TC015 | Accessibility | Screen reader compatibility | 1. Use NVDA/JAWS<br>2. Navigate entire site<br>3. Verify content read correctly<br>4. Check form labels<br>5. Test landmark navigation | All content accessible to screen readers | | | High | WCAG compliance |
| TC016 | Accessibility | Color contrast compliance | 1. Use contrast checker<br>2. Test all text/background combinations<br>3. Verify WCAG AA standards<br>4. Check focus indicators<br>5. Test high contrast mode | All color combinations meet WCAG AA (4.5:1) | | | High | Visual accessibility |
| TC017 | Accessibility | Accessibility toolbar functions | 1. Test font size controls<br>2. Toggle high contrast<br>3. Verify settings persist<br>4. Check localStorage<br>5. Test across page navigation | Toolbar controls work, settings persist | | | Medium | Enhanced accessibility |
| TC018 | Performance | Page load times acceptable | 1. Use Lighthouse audit<br>2. Test on 3G connection<br>3. Measure Time to Interactive<br>4. Check Cumulative Layout Shift<br>5. Verify Core Web Vitals | Pages load under 3s, good Core Web Vitals scores | | | High | User experience |
| TC019 | Performance | Image loading optimization | 1. Check lazy loading implementation<br>2. Verify WebP format usage<br>3. Test on slow connection<br>4. Check image size optimization<br>5. Monitor loading waterfall | Images load efficiently, lazy loading works | | | Medium | Performance optimization |
| TC020 | Mobile | Responsive design across devices | 1. Test on various screen sizes<br>2. Check touch target sizes<br>3. Verify text readability<br>4. Test form usability<br>5. Check navigation adaptation | Site works well on all tested devices | | | High | Mobile user experience |
| TC021 | Mobile | Touch interaction responsiveness | 1. Test tap responses<br>2. Check scroll smoothness<br>3. Verify swipe gestures<br>4. Test form input focus<br>5. Check button press feedback | All touch interactions responsive and clear | | | Medium | Mobile usability |
| TC022 | Forms | Real-time validation feedback | 1. Type in form fields<br>2. Check validation messages<br>3. Verify error styling<br>4. Test success indicators<br>5. Check accessibility of messages | Validation provides immediate, clear feedback | | | Medium | User experience |
| TC023 | Forms | Form field accessibility | 1. Check label associations<br>2. Verify required field indicators<br>3. Test error message announcements<br>4. Check fieldset grouping<br>5. Verify tab order | All form fields properly accessible | | | High | Form accessibility |
| TC024 | Language | Uzbek language display | 1. Verify all UI text in Uzbek<br>2. Check character encoding<br>3. Test text wrapping<br>4. Verify font rendering<br>5. Check content localization | All text displays correctly in Uzbek | | | Medium | Localization |
| TC025 | Security | Form data handling | 1. Submit contact forms<br>2. Check data transmission security<br>3. Verify no sensitive data in URLs<br>4. Test input sanitization<br>5. Check error message security | Forms handle data securely, no information leakage | | | High | Data protection |

---

## Test Execution Schedule

### Phase 1: Unit and Component Testing (Week 1)
- **Days 1-2**: Individual component testing
- **Days 3-4**: Form validation and functionality
- **Day 5**: Component integration testing

### Phase 2: Accessibility Testing (Week 2)
- **Days 1-2**: Automated accessibility scanning
- **Days 3-4**: Manual accessibility testing
- **Day 5**: Screen reader testing with users

### Phase 3: Cross-Browser and Device Testing (Week 3)
- **Days 1-2**: Desktop browser compatibility
- **Days 3-4**: Mobile device testing
- **Day 5**: Performance testing across platforms

### Phase 4: User Acceptance Testing (Week 4)
- **Days 1-3**: User testing sessions with target demographics
- **Days 4-5**: Bug fixes and retesting

---

## Test Data and Scenarios

### Sample Test Data

#### Valid Contact Form Data
```
firstName: "Aziz"
lastName: "Karimov"
email: "aziz.karimov@example.com"
phone: "+998901234567"
subject: "Ijara haqida"
message: "Samarqanddagi ekologik uylar haqida ma'lumot kerak."
preferredContact: "email"
```

#### Invalid Contact Form Data
```
firstName: "" (empty)
lastName: "A" (too short)
email: "invalid-email" (invalid format)
phone: "123" (too short)
subject: "" (not selected)
message: "Hi" (too short)
```

#### Filter Test Scenarios
```
Price Range: [$45, $200]
City: "Toshkent"
Amenities: ["wifi", "kitchen", "parking"]
Energy Features: ["solar", "water-saving"]
Accessibility Features: ["wheelchair-access"]
```

### User Journey Test Scenarios

#### Scenario 1: Business Traveler Booking
1. **Context**: Environmental consultant needs eco-friendly accommodation in Tashkent
2. **Journey**: Home → Rentals → Apply filters → View rental → Contact form
3. **Success Criteria**: Completes booking inquiry within 5 minutes

#### Scenario 2: Family Planning Eco-Vacation
1. **Context**: Family with accessibility needs planning 5-day eco-tour
2. **Journey**: Home → Packages → Compare packages → Select medium → Contact
3. **Success Criteria**: Understands package options and submits inquiry

#### Scenario 3: First-Time Eco-Tourist
1. **Context**: Young professional exploring eco-tourism options
2. **Journey**: Home → About → Experiences → Tips → Rentals → Browse
3. **Success Criteria**: Gains understanding of eco-tourism and finds suitable rental

---

## Defect Classification

### Severity Levels

**Critical (P1)**:
- Site crashes or completely unusable
- Major accessibility violations (keyboard navigation failure)
- Security vulnerabilities
- Data loss or corruption

**High (P2)**:
- Core functionality broken (filters, forms, navigation)
- WCAG AA compliance failures
- Performance issues over 5 seconds load time
- Mobile usability problems

**Medium (P3)**:
- Minor functionality issues
- Visual design inconsistencies
- Non-critical accessibility issues
- Performance under 3 seconds but over optimal

**Low (P4)**:
- Cosmetic issues
- Minor text corrections
- Enhancement suggestions
- Browser-specific minor issues

---

## Test Environment Setup

### Required Tools and Software

#### Testing Tools
- **Browser DevTools**: Chrome, Firefox, Safari developer tools
- **Lighthouse**: Performance and accessibility auditing
- **WAVE**: Web accessibility evaluation
- **axe-core**: Accessibility testing extension
- **ResponsivelyApp**: Multi-device testing
- **BrowserStack**: Cross-browser testing platform

#### Performance Testing
- **WebPageTest**: Detailed performance analysis
- **GTmetrix**: Performance monitoring
- **Pingdom**: Website speed testing
- **Chrome User Experience Report**: Real user metrics

#### Accessibility Testing
- **NVDA**: Windows screen reader
- **JAWS**: Professional screen reader
- **VoiceOver**: macOS/iOS screen reader
- **Colour Contrast Analyser**: Color contrast validation
- **Accessibility Insights**: Microsoft accessibility testing

### Test Data Management

#### Test User Accounts
```
Test User 1:
- Email: test1@greenstay-test.uz
- Role: Regular user
- Preferences: High contrast, large font

Test User 2:
- Email: test2@greenstay-test.uz  
- Role: Business user
- Preferences: Standard settings
```

#### Test Content
- Sample rental properties with various eco-features
- Test images optimized for different resolutions
- Sample form submissions with edge cases
- Multilingual content samples

---

## Acceptance Criteria

### Functional Requirements
- ✅ All navigation links work correctly
- ✅ Forms submit and validate properly
- ✅ Filters apply correctly to rental listings
- ✅ Map integration functions with markers
- ✅ Contact form sends notifications
- ✅ Accessibility toolbar persists settings

### Performance Requirements
- ✅ Page load time under 3 seconds on 3G
- ✅ Lighthouse Performance score ≥ 90
- ✅ Core Web Vitals in "Good" range
- ✅ Images load progressively
- ✅ No layout shift during loading

### Accessibility Requirements
- ✅ WCAG 2.2 AA compliance verified
- ✅ Keyboard navigation throughout site
- ✅ Screen reader compatibility confirmed
- ✅ Color contrast ratios meet standards
- ✅ Focus indicators clearly visible

### Compatibility Requirements
- ✅ Works in all specified browsers
- ✅ Responsive on all device sizes
- ✅ Touch interactions work on mobile
- ✅ Consistent experience across platforms
- ✅ Graceful degradation for older browsers

This comprehensive test plan ensures the Green Stay website meets all functional, accessibility, performance, and usability requirements before launch.