# DemoQA Application - Comprehensive Test Plan

## Application Overview

DemoQA is a comprehensive testing practice website designed for QA engineers and developers to practice web automation testing. The application features six main testing categories with various interactive elements and scenarios:

- **Elements**: 9 different element interaction scenarios including forms, buttons, links, and dynamic properties
- **Forms**: Practice form with complex field validation and submission
- **Alerts, Frame & Windows**: Pop-ups, alerts, frames, and window handling scenarios
- **Widgets**: Interactive UI components like date pickers, sliders, and progress bars
- **Interactions**: Drag & drop, sortable lists, and selectable components
- **Book Store Application**: Complete application flow with user registration, login, and book management

**Key Testing Features:**
- Form validation and submission
- Element state changes and visibility
- JavaScript alerts and confirmations
- Frame and window switching
- File upload/download functionality
- Dynamic content and AJAX interactions
- User authentication flows
- CRUD operations

## Test Scenarios

### **SECTION 1: ELEMENTS**

#### **1.1 Text Box Functionality**

**Seed:** `tests/seed.spec.ts`

##### 1.1.1 Valid Text Box Submission
**Steps:**
1. Navigate to https://demoqa.com/text-box
2. Fill "Full Name" field with "John Doe"
3. Fill "Email" field with "john.doe@example.com"
4. Fill "Current Address" field with "123 Main Street, City, State"
5. Fill "Permanent Address" field with "456 Oak Avenue, City, State"
6. Click "Submit" button

**Expected Results:**
- Form submits successfully
- Output section displays all entered information
- Name appears as "Name:John Doe"
- Email appears as "Email:john.doe@example.com"
- Current address displays correctly
- Permanent address displays correctly

##### 1.1.2 Email Field Validation
**Steps:**
1. Navigate to https://demoqa.com/text-box
2. Fill "Full Name" field with "Test User"
3. Fill "Email" field with "invalid-email"
4. Fill "Current Address" field with "Test Address"
5. Click "Submit" button

**Expected Results:**
- Email field shows validation error styling
- Form does not submit with invalid email
- Error indication appears (red border or similar)

##### 1.1.3 Empty Form Submission
**Steps:**
1. Navigate to https://demoqa.com/text-box
2. Leave all fields empty
3. Click "Submit" button

**Expected Results:**
- Form behavior with empty fields is handled gracefully
- No errors thrown to console
- Appropriate feedback provided to user

##### 1.1.4 Special Characters in Text Fields
**Steps:**
1. Navigate to https://demoqa.com/text-box
2. Fill "Full Name" field with "José García-Smith Jr."
3. Fill "Email" field with "test+user@example-domain.co.uk"
4. Fill "Current Address" field with "123 Main St. #4B, Apt. 2A"
5. Fill "Permanent Address" field with "456 Oak Ave., Unit 3C"
6. Click "Submit" button

**Expected Results:**
- All special characters are handled correctly
- Output displays exactly as entered
- No character encoding issues

#### **1.2 Check Box Functionality**

##### 1.2.1 Single Checkbox Selection
**Steps:**
1. Navigate to https://demoqa.com/checkbox
2. Click on "Home" checkbox
3. Verify checkbox state

**Expected Results:**
- Home checkbox becomes checked
- Result text displays "home"
- Checkbox visual state updates correctly

##### 1.2.2 Nested Checkbox Expansion
**Steps:**
1. Navigate to https://demoqa.com/checkbox
2. Click expand arrow next to "Home"
3. Verify nested options appear
4. Select "Desktop" checkbox
5. Verify parent checkbox state

**Expected Results:**
- Nested checkboxes become visible
- Desktop checkbox can be selected
- Parent checkbox shows appropriate state (partial/full selection)
- Result text updates accordingly

##### 1.2.3 Multiple Checkbox Selections
**Steps:**
1. Navigate to https://demoqa.com/checkbox
2. Expand all checkbox categories
3. Select multiple checkboxes from different categories
4. Verify result text

**Expected Results:**
- All selected items appear in result text
- Multiple selections are handled correctly
- Parent checkboxes show correct states

#### **1.3 Radio Button Functionality**

##### 1.3.1 Radio Button Selection
**Steps:**
1. Navigate to https://demoqa.com/radio-button
2. Click "Yes" radio button
3. Verify selection and result text
4. Click "Impressive" radio button
5. Verify previous selection is cleared

**Expected Results:**
- Only one radio button selected at a time
- Result text updates with selected option
- Visual feedback shows selected state

##### 1.3.2 Disabled Radio Button
**Steps:**
1. Navigate to https://demoqa.com/radio-button
2. Attempt to click "No" radio button
3. Verify it cannot be selected

**Expected Results:**
- "No" radio button remains unselectable
- No result text appears for disabled option
- Cursor shows disabled state when hovering

#### **1.4 Web Tables Functionality**

##### 1.4.1 Table Data Display
**Steps:**
1. Navigate to https://demoqa.com/webtables
2. Verify default table data is displayed
3. Check all column headers are present
4. Verify sorting functionality on columns

**Expected Results:**
- Table displays with default employee records
- All columns (First Name, Last Name, Age, Email, Salary, Department) are visible
- Table data is properly formatted
- Action buttons (Edit/Delete) are present for each row

##### 1.4.2 Add New Record
**Steps:**
1. Navigate to https://demoqa.com/webtables
2. Click "Add" button
3. Fill registration form with valid data:
   - First Name: "Jane"
   - Last Name: "Smith"
   - Email: "jane.smith@example.com"
   - Age: "30"
   - Salary: "75000"
   - Department: "Marketing"
4. Click "Submit" button

**Expected Results:**
- Registration form modal opens
- All fields accept input correctly
- New record appears in table after submission
- Modal closes after successful submission

##### 1.4.3 Edit Existing Record
**Steps:**
1. Navigate to https://demoqa.com/webtables
2. Click edit button for first record
3. Modify "Salary" field to "85000"
4. Click "Submit" button

**Expected Results:**
- Edit form opens with pre-filled data
- Changes are saved successfully
- Table reflects updated information
- No data corruption occurs

##### 1.4.4 Delete Record
**Steps:**
1. Navigate to https://demoqa.com/webtables
2. Click delete button for a record
3. Verify record removal

**Expected Results:**
- Record is removed from table immediately
- No confirmation dialog appears
- Table re-renders correctly without deleted record

##### 1.4.5 Search Functionality
**Steps:**
1. Navigate to https://demoqa.com/webtables
2. Enter "Cierra" in search box
3. Verify filtered results
4. Clear search box
5. Verify all records return

**Expected Results:**
- Table filters to show only matching records
- Search is case-insensitive
- Clear search returns all original records
- No records found message appears for invalid searches

#### **1.5 Button Interactions**

##### 1.5.1 Different Click Types
**Steps:**
1. Navigate to https://demoqa.com/buttons
2. Double-click "Double Click Me" button
3. Right-click "Right Click Me" button
4. Single-click "Click Me" button

**Expected Results:**
- Double-click message appears: "You have done a double click"
- Right-click message appears: "You have done a right click"
- Single-click message appears: "You have done a dynamic click"
- Each action shows distinct feedback

#### **1.6 Links Testing**

##### 1.6.1 Simple Link Navigation
**Steps:**
1. Navigate to https://demoqa.com/links
2. Click "Home" link
3. Verify navigation to home page
4. Navigate back to links page

**Expected Results:**
- Link navigates to DemoQA home page
- New tab/window opens appropriately
- Navigation functions correctly

##### 1.6.2 API Call Links
**Steps:**
1. Navigate to https://demoqa.com/links
2. Click "Created" link (API call)
3. Verify response message
4. Click "No Content" link
5. Verify appropriate response

**Expected Results:**
- API call links show response status
- Different HTTP status codes return appropriate messages
- Response text appears below links section

#### **1.7 Broken Links and Images**

##### 1.7.1 Valid Image Display
**Steps:**
1. Navigate to https://demoqa.com/broken
2. Verify valid image displays correctly
3. Check image properties and accessibility

**Expected Results:**
- Valid image loads and displays properly
- Image has appropriate alt text
- No console errors for valid image

##### 1.7.2 Broken Image Handling
**Steps:**
1. Navigate to https://demoqa.com/broken
2. Verify broken image placeholder
3. Check for console errors

**Expected Results:**
- Broken image shows placeholder or alt text
- Console may show 404 error for broken image
- Page continues to function normally

##### 1.7.3 Broken Link Testing
**Steps:**
1. Navigate to https://demoqa.com/broken
2. Click broken link
3. Verify error page handling

**Expected Results:**
- Broken link leads to appropriate error page
- Error is handled gracefully
- User can navigate back to application

#### **1.8 File Upload and Download**

##### 1.8.1 File Upload Functionality
**Steps:**
1. Navigate to https://demoqa.com/upload-download
2. Click "Select a file" button
3. Select a test file (image, PDF, or text file)
4. Verify file upload confirmation

**Expected Results:**
- File picker dialog opens
- Selected file name appears after selection
- Upload confirmation message displays
- File size and type are validated appropriately

##### 1.8.2 File Download Functionality
**Steps:**
1. Navigate to https://demoqa.com/upload-download
2. Click "Download" button
3. Verify file download process

**Expected Results:**
- Download process initiates
- File downloads to default download location
- Downloaded file is accessible and valid
- No errors occur during download

#### **1.9 Dynamic Properties**

##### 1.9.1 Button Enable After Delay
**Steps:**
1. Navigate to https://demoqa.com/dynamic-properties
2. Wait for "Will enable 5 seconds" button
3. Verify button becomes enabled
4. Click the button after it's enabled

**Expected Results:**
- Button is initially disabled
- Button becomes enabled after 5 seconds
- Button can be clicked once enabled
- Visual state changes appropriately

##### 1.9.2 Color Change Property
**Steps:**
1. Navigate to https://demoqa.com/dynamic-properties
2. Wait for color change button
3. Verify color changes after delay

**Expected Results:**
- Button color changes after specified time
- Color transition is visible
- Button functionality remains intact

##### 1.9.3 Visible After Delay
**Steps:**
1. Navigate to https://demoqa.com/dynamic-properties
2. Wait for "Visible After 5 Seconds" button to appear
3. Verify button visibility and functionality

**Expected Results:**
- Button is initially invisible
- Button appears after 5 seconds
- Button is clickable once visible

### **SECTION 2: FORMS**

#### **2.1 Practice Form Comprehensive Testing**

##### 2.1.1 Complete Form Submission with Valid Data
**Steps:**
1. Navigate to https://demoqa.com/automation-practice-form
2. Fill all required fields:
   - First Name: "John"
   - Last Name: "Doe"
   - Email: "john.doe@example.com"
   - Gender: Select "Male"
   - Mobile: "1234567890"
   - Date of Birth: "15 Jan 1990"
   - Subjects: "Computer Science"
   - Hobbies: Select "Sports"
   - Current Address: "123 Main St, City, State"
   - State: "NCR"
   - City: "Delhi"
3. Click "Submit" button

**Expected Results:**
- Form submits successfully
- Confirmation modal appears with all entered data
- All fields display correctly in confirmation
- Modal can be closed properly

##### 2.1.2 Form Validation Testing
**Steps:**
1. Navigate to https://demoqa.com/automation-practice-form
2. Leave required fields empty
3. Click "Submit" button
4. Verify validation messages

**Expected Results:**
- Required field validation triggers
- Visual indicators show missing required fields
- Form does not submit with missing required data
- User receives clear feedback on required fields

##### 2.1.3 Date Picker Functionality
**Steps:**
1. Navigate to https://demoqa.com/automation-practice-form
2. Click "Date of Birth" field
3. Navigate to different months and years
4. Select a specific date
5. Verify date selection

**Expected Results:**
- Date picker opens when field is clicked
- Month and year navigation works correctly
- Selected date appears in field
- Date format is correct

##### 2.1.4 Multi-Select Subjects Field
**Steps:**
1. Navigate to https://demoqa.com/automation-practice-form
2. Click "Subjects" field
3. Type "Comp" and select "Computer Science"
4. Add another subject "Math"
5. Verify multiple selections

**Expected Results:**
- Autocomplete suggestions appear while typing
- Multiple subjects can be selected
- Selected subjects display as tags
- Tags can be removed individually

##### 2.1.5 File Upload in Form
**Steps:**
1. Navigate to https://demoqa.com/automation-practice-form
2. Click "Select a file" under Picture
3. Select an image file
4. Complete form and submit

**Expected Results:**
- File picker opens correctly
- Selected file name displays
- Form submits with file attachment
- File attachment is confirmed in submission modal

##### 2.1.6 State and City Dependency
**Steps:**
1. Navigate to https://demoqa.com/automation-practice-form
2. Select "NCR" from State dropdown
3. Verify City dropdown is populated with NCR cities
4. Select different state "Uttar Pradesh"
5. Verify City dropdown updates accordingly

**Expected Results:**
- City dropdown is initially disabled
- Selecting a state enables and populates city dropdown
- Cities are filtered based on selected state
- Changing state updates available cities

### **SECTION 3: ALERTS, FRAME & WINDOWS**

#### **3.1 Browser Alerts**

##### 3.1.1 Simple Alert Handling
**Steps:**
1. Navigate to https://demoqa.com/alerts
2. Click "Click me" button for simple alert
3. Verify alert appears
4. Click "OK" to dismiss alert

**Expected Results:**
- JavaScript alert dialog appears
- Alert contains expected message
- Alert can be dismissed with OK button
- Page continues to function after dismissal

##### 3.1.2 Confirmation Alert
**Steps:**
1. Navigate to https://demoqa.com/alerts
2. Click "Click me" button for confirm alert
3. Click "OK" on confirmation dialog
4. Verify result message
5. Repeat and click "Cancel"

**Expected Results:**
- Confirmation dialog appears with OK/Cancel options
- Clicking OK shows "You selected Ok"
- Clicking Cancel shows "You selected Cancel"
- Different actions produce different results

##### 3.1.3 Prompt Alert
**Steps:**
1. Navigate to https://demoqa.com/alerts
2. Click "Click me" button for prompt alert
3. Enter "Test Name" in prompt
4. Click "OK"
5. Verify result displays entered text

**Expected Results:**
- Prompt dialog appears with text input
- Entered text is captured correctly
- Result shows "You entered Test Name"
- Canceling prompt shows appropriate message

#### **3.2 Frame Handling**

##### 3.2.1 Single Frame Interaction
**Steps:**
1. Navigate to https://demoqa.com/frames
2. Verify frame content is displayed
3. Switch to frame context
4. Interact with frame elements
5. Switch back to main page

**Expected Results:**
- Frame loads and displays content correctly
- Frame switching works properly
- Elements within frame are accessible
- Can return to main page context

##### 3.2.2 Nested Frames
**Steps:**
1. Navigate to https://demoqa.com/nestedframes
2. Identify parent and child frames
3. Switch to parent frame
4. Switch to nested child frame
5. Verify content in each frame

**Expected Results:**
- Both parent and child frames are accessible
- Frame hierarchy is navigable
- Content in each frame is correct
- Frame switching maintains context properly

#### **3.3 Window Handling**

##### 3.3.1 New Tab Opening
**Steps:**
1. Navigate to https://demoqa.com/browser-windows
2. Click "New Tab" button
3. Verify new tab opens
4. Switch to new tab and verify content
5. Close new tab and return to original

**Expected Results:**
- New tab opens when button is clicked
- New tab contains expected content
- Can switch between tabs
- Original tab remains intact

##### 3.3.2 New Window Opening
**Steps:**
1. Navigate to https://demoqa.com/browser-windows
2. Click "New Window" button
3. Verify new window opens
4. Interact with new window
5. Close new window

**Expected Results:**
- New browser window opens
- New window has expected dimensions and content
- Can interact with elements in new window
- Original window remains functional

### **SECTION 4: WIDGETS**

#### **4.1 Accordian Functionality**

##### 4.1.1 Accordian Expand/Collapse
**Steps:**
1. Navigate to https://demoqa.com/accordian
2. Click first accordian header
3. Verify content expands
4. Click second accordian header
5. Verify first collapses and second expands

**Expected Results:**
- Accordian sections expand when clicked
- Only one section is open at a time
- Content is fully visible when expanded
- Smooth animation transitions occur

#### **4.2 Auto Complete**

##### 4.2.1 Single Value Auto Complete
**Steps:**
1. Navigate to https://demoqa.com/auto-complete
2. Start typing in single value field
3. Select suggestion from dropdown
4. Verify selection

**Expected Results:**
- Suggestions appear while typing
- Suggestions match entered text
- Selection completes the field
- Only one value can be selected

##### 4.2.2 Multiple Values Auto Complete
**Steps:**
1. Navigate to https://demoqa.com/auto-complete
2. Type and select multiple colors
3. Verify multiple selections display
4. Remove individual selections

**Expected Results:**
- Multiple values can be selected
- Each selection appears as a removable tag
- Tags can be removed individually
- Field accepts additional selections

#### **4.3 Date Picker**

##### 4.3.1 Simple Date Selection
**Steps:**
1. Navigate to https://demoqa.com/date-picker
2. Click "Select Date" field
3. Navigate to different month
4. Select a specific date
5. Verify date format

**Expected Results:**
- Date picker calendar opens
- Month navigation works correctly
- Selected date appears in correct format
- Calendar closes after selection

##### 4.3.2 Date and Time Picker
**Steps:**
1. Navigate to https://demoqa.com/date-picker
2. Click "Date And Time" field
3. Select date and specific time
4. Verify date/time format

**Expected Results:**
- Combined date/time picker opens
- Time selection is available
- Both date and time are captured
- Format includes both date and time

#### **4.4 Slider**

##### 4.4.1 Slider Value Selection
**Steps:**
1. Navigate to https://demoqa.com/slider
2. Drag slider to different positions
3. Verify value updates in real-time
4. Use keyboard arrow keys to adjust
5. Verify final value

**Expected Results:**
- Slider responds to mouse drag
- Value updates as slider moves
- Keyboard navigation works
- Final value is accurate

#### **4.5 Progress Bar**

##### 4.5.1 Progress Bar Animation
**Steps:**
1. Navigate to https://demoqa.com/progress-bar
2. Click "Start" button
3. Watch progress bar animation
4. Wait for completion
5. Verify completion state

**Expected Results:**
- Progress bar starts animating when clicked
- Progress increases smoothly
- Percentage updates accurately
- Completion state is clearly indicated

#### **4.6 Tabs**

##### 4.6.1 Tab Navigation
**Steps:**
1. Navigate to https://demoqa.com/tabs
2. Click each tab (What, Origin, Use, More)
3. Verify content changes
4. Verify only one tab is active at a time

**Expected Results:**
- Tab content changes when clicked
- Only active tab shows highlighted state
- Content is appropriate for each tab
- Tab switching is smooth

#### **4.7 Tool Tips**

##### 4.7.1 Hover Tool Tips
**Steps:**
1. Navigate to https://demoqa.com/tool-tips
2. Hover over "Hover me to see" button
3. Verify tooltip appears
4. Hover over text link
5. Verify tooltip content

**Expected Results:**
- Tooltips appear on hover
- Tooltip content is relevant
- Tooltips disappear when not hovering
- Multiple elements support tooltips

#### **4.8 Menu**

##### 4.8.1 Dropdown Menu Navigation
**Steps:**
1. Navigate to https://demoqa.com/menu
2. Hover over "Main Item 2"
3. Verify submenu appears
4. Navigate to nested submenu
5. Click menu item

**Expected Results:**
- Submenus appear on hover
- Nested navigation works correctly
- Menu items are clickable
- Menu hierarchy is clear

### **SECTION 5: INTERACTIONS**

#### **5.1 Sortable Lists**

##### 5.1.1 Drag and Drop Sorting
**Steps:**
1. Navigate to https://demoqa.com/sortable
2. Drag "Two" item above "One"
3. Verify list order changes
4. Drag multiple items to reorder
5. Verify final order is correct

**Expected Results:**
- Items can be dragged and dropped
- List order updates in real-time
- Visual feedback during drag operation
- Final order is maintained

#### **5.2 Selectable Items**

##### 5.2.1 Single Item Selection
**Steps:**
1. Navigate to https://demoqa.com/selectable
2. Click on "Cras justo odio" item
3. Verify item becomes selected
4. Click another item
5. Verify previous selection is cleared

**Expected Results:**
- Items become selected when clicked
- Visual indication shows selected state
- Only one item selected at a time (default behavior)
- Selection state is clear

##### 5.2.2 Multiple Item Selection
**Steps:**
1. Navigate to https://demoqa.com/selectable
2. Hold Ctrl and click multiple items
3. Verify multiple selections
4. Click empty area to deselect

**Expected Results:**
- Multiple items can be selected with Ctrl+click
- All selected items show selected state
- Deselection works properly
- Selection count is accurate

#### **5.3 Resizable Elements**

##### 5.3.1 Element Resizing
**Steps:**
1. Navigate to https://demoqa.com/resizable
2. Drag resize handle to make element larger
3. Verify element dimensions change
4. Resize to smaller dimensions
5. Test minimum/maximum constraints

**Expected Results:**
- Element can be resized by dragging handles
- Dimensions update in real-time
- Resize constraints are enforced
- Visual feedback during resize operation

#### **5.4 Droppable Elements**

##### 5.4.1 Simple Drag and Drop
**Steps:**
1. Navigate to https://demoqa.com/droppable
2. Drag "Drag me" box to "Drop here" area
3. Verify drop feedback
4. Verify target area changes state

**Expected Results:**
- Drag operation provides visual feedback
- Drop zone highlights when draggable is over it
- Successful drop changes target appearance
- Drop confirmation message appears

##### 5.4.2 Accept/Not Accept Drops
**Steps:**
1. Navigate to https://demoqa.com/droppable
2. Go to "Accept" tab
3. Drag "Acceptable" element to drop zone
4. Drag "Not Acceptable" element to drop zone
5. Verify different behaviors

**Expected Results:**
- Acceptable elements can be dropped
- Non-acceptable elements are rejected
- Different visual feedback for each case
- Drop zone behavior varies based on element type

#### **5.5 Dragabble Elements**

##### 5.5.1 Simple Drag Movement
**Steps:**
1. Navigate to https://demoqa.com/dragabble
2. Drag the "Drag me" box to different positions
3. Verify element moves freely
4. Test boundary constraints

**Expected Results:**
- Element can be dragged freely
- Element follows mouse cursor during drag
- Element position is maintained after drop
- Boundary constraints work if applicable

##### 5.5.2 Axis Restricted Dragging
**Steps:**
1. Navigate to https://demoqa.com/dragabble
2. Go to "Axis Restricted" tab
3. Test "Only X" restricted dragging
4. Test "Only Y" restricted dragging

**Expected Results:**
- X-restricted element only moves horizontally
- Y-restricted element only moves vertically
- Movement is constrained to specified axis
- Visual feedback indicates restriction

### **SECTION 6: BOOK STORE APPLICATION**

#### **6.1 User Registration**

##### 6.1.1 Valid User Registration
**Steps:**
1. Navigate to https://demoqa.com/register
2. Fill registration form:
   - First Name: "John"
   - Last Name: "Doe"
   - Username: "johndoe123"
   - Password: "Password@123"
3. Complete CAPTCHA
4. Click "Register" button

**Expected Results:**
- Registration form accepts all valid data
- CAPTCHA validation works
- Successful registration message appears
- User is redirected appropriately

##### 6.1.2 Registration Validation
**Steps:**
1. Navigate to https://demoqa.com/register
2. Try registration with:
   - Empty required fields
   - Invalid username format
   - Weak password
   - Mismatched password confirmation

**Expected Results:**
- Validation errors appear for each invalid field
- Form does not submit with invalid data
- Clear error messages guide user
- Password strength requirements are enforced

#### **6.2 User Login**

##### 6.2.1 Successful Login
**Steps:**
1. Navigate to https://demoqa.com/login
2. Enter valid credentials
3. Click "Login" button
4. Verify successful login

**Expected Results:**
- Login form accepts credentials
- Successful login redirects to profile page
- User session is established
- Navigation shows logged-in state

##### 6.2.2 Invalid Login Attempts
**Steps:**
1. Navigate to https://demoqa.com/login
2. Try login with incorrect username
3. Try login with incorrect password
4. Try login with empty fields

**Expected Results:**
- Invalid credentials show error message
- Login fails gracefully
- No sensitive information exposed
- Clear feedback provided to user

#### **6.3 Book Store Operations**

##### 6.3.1 Browse Book Collection
**Steps:**
1. Navigate to https://demoqa.com/books
2. Verify book list displays
3. Check book details (title, author, publisher)
4. Test pagination if available
5. Test search functionality

**Expected Results:**
- Book collection loads properly
- All book information is displayed correctly
- Pagination works smoothly
- Search filters books effectively

##### 6.3.2 Book Details View
**Steps:**
1. Navigate to https://demoqa.com/books
2. Click on a specific book
3. Verify book details page
4. Check all book information
5. Test "Add to Collection" functionality

**Expected Results:**
- Book details page loads correctly
- All book metadata is displayed
- Add to Collection button functions
- Navigation back to book list works

##### 6.3.3 User Profile and Collection
**Steps:**
1. Login to book store application
2. Navigate to profile page
3. Add books to collection
4. Verify collection displays correctly
5. Test book removal from collection

**Expected Results:**
- User profile displays correctly
- Books can be added to personal collection
- Collection shows user's books
- Books can be removed from collection
- Collection updates reflect in real-time

#### **6.4 Book Store Search and Filter**

##### 6.4.1 Search Functionality
**Steps:**
1. Navigate to https://demoqa.com/books
2. Enter book title in search box
3. Verify filtered results
4. Search by author name
5. Test partial search terms

**Expected Results:**
- Search filters books in real-time
- Search works for both title and author
- Partial matches are returned
- Search is case-insensitive
- Clear search returns all books

##### 6.4.2 Empty Search Results
**Steps:**
1. Navigate to https://demoqa.com/books
2. Search for non-existent book
3. Verify "No books found" message
4. Clear search and verify all books return

**Expected Results:**
- Empty results show appropriate message
- No books found state is handled gracefully
- Clear search functionality works
- User can easily return to full book list

## **CROSS-BROWSER TESTING REQUIREMENTS**

### **Supported Browsers**
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)  
- Safari (latest version)
- Edge (latest version)

### **Responsive Design Testing**
- Desktop (1920x1080, 1366x768)
- Tablet (768x1024, 1024x768)
- Mobile (375x667, 414x896)

### **Performance Testing**
- Page load times under 3 seconds
- Form submission responses under 2 seconds
- Animation frame rates maintain 60fps
- Memory usage remains stable during long sessions

## **ACCESSIBILITY TESTING**

### **WCAG 2.1 Compliance**
- Keyboard navigation for all interactive elements
- Screen reader compatibility
- Color contrast ratios meet AA standards
- Alt text for all images
- Proper heading hierarchy
- Focus indicators visible and clear

### **Keyboard Navigation**
- Tab order is logical and complete
- All functionality accessible via keyboard
- Escape key closes modals and dropdowns
- Enter/Space activate buttons and links

## **EXECUTION GUIDELINES**

### **Test Environment Setup**
- Use clean browser profiles for each test run
- Clear cache and cookies between test suites
- Ensure stable internet connection
- Use consistent viewport sizes

### **Test Data Management**
- Use unique test data for each execution
- Clean up test data after execution
- Maintain test data independence
- Use data-driven approaches where possible

### **Reporting Requirements**
- Document all test results with screenshots
- Report performance metrics for key operations
- Log browser console errors and warnings
- Include accessibility audit results

### **Failure Handling**
- Capture full page screenshots on failures
- Record browser console logs
- Document steps to reproduce issues
- Include environment details in bug reports

This comprehensive test plan covers all major functionality areas of the DemoQA application and provides detailed scenarios for thorough testing coverage. Each scenario includes specific steps and expected results to ensure consistent and reliable test execution.