/* ==========================================================
   سهلي — طبقة اللغة العربية / الإنجليزية
   Sahly — Arabic / English layer
   ========================================================== */
(function () {
  'use strict';
  var D = {"سهلي كلينك": "Sahly Clinic", "سيستم إدارة عيادة كامل": "A complete clinic management system", "من أول حجز الموعد لحد ملف المريض": "from booking the appointment to the patient file", "مواعيد، استقبال، كشف، روشتة، فواتير وتقارير — كل ده في مكان واحد وبصلاحيات لكل دور.": "Appointments, reception, consultations, prescriptions, invoices and reports — all in one place, with permissions per role.", "استقبال:": "Reception:", "يحجز ويستقبل ويحصّل": "books, checks in and collects payment", "دكتور:": "Doctor:", "يشوف طابور النهاردة ويكتب الكشف والروشتة": "sees today's queue, writes the consultation and prescription", "مدير:": "Manager:", "كل حاجة + الأطباء والخدمات والتقارير": "everything, plus doctors, services and reports", "نسخة تجريبية — البيانات في المتصفح، من غير سيرفر": "Demo version — data lives in the browser, no server", "تسجيل الدخول": "Sign in", "اختار دور وجرّب على طول، أو اكتب بيانات الدخول.": "Pick a role and try it right away, or type the login details.", "ده عرض تجريبي بس: البيانات اللي جوه وهمية، والحسابات اللي تحت للتجربة فقط، وأي حاجة تكتبها بتتحفظ في المتصفح ده لوحده. متسجّلش بيانات مرضى حقيقيين.": "This is a demo only: the data inside is fictional, the accounts below are for testing only, and anything you type is saved in this browser alone. Do not enter real patient data.", "مدير النظام": "System manager", "دخول سريع ←": "Quick sign in ←", "استقبال": "Reception", "دكتور": "Doctor", "اسم المستخدم": "Username", "كلمة المرور": "Password", "دخول": "Sign in", "بيانات تجريبية — تقدر تدخل بأي دور من التلاتة": "Demo data — you can sign in with any of the three roles", "سيستم إدارة عيادة": "Clinic management system", "سيستم محاسبي": "Accounting system", "خروج": "Sign out", "نسخة تجريبية للعرض: كل البيانات وهمية، والحسابات للتجربة بس، وأي حاجة تكتبها بتتحفظ في المتصفح ده لوحده — مش مكان آمن لبيانات مرضى حقيقيين.": "Demo for viewing: all data is fictional, the accounts are for testing only, and anything you type is saved in this browser alone — not a safe place for real patient data.", "كل حاجة بتتحفظ في المتصفح بتاعك. جرّب تضيف مريض، احجز موعد، واعمل كشف كامل — ببيانات مرضى وهمية بس، ومتحطش بيانات مريض حقيقي هنا.": "Everything is saved in your own browser. Try adding a patient, booking an appointment and running a full consultation — with fictional patients only, and do not put real patient data here.", "— مدير": "— Manager", "لوحة اليوم": "Today", "تقويم المواعيد": "Appointment calendar", "المواعيد": "Appointments", "المرضى": "Patients", "تذكير المرضى": "Patient reminders", "تقفيل اليوم": "Close the day", "الأطباء والخدمات": "Doctors and services", "عيادة النور التخصصية": "Al Noor Specialist Clinic", "+ حجز موعد": "+ Book appointment", "+ مريض جديد": "+ New patient", "مواعيد النهاردة": "Today's appointments", "كشوفات النهاردة": "Today's consultations", "إيراد النهاردة": "Today's revenue", "من الكشوفات": "from consultations", "مرضى جدد": "New patients", "طابور النهاردة": "Today's queue", "كل المواعيد": "All appointments", "كشف جديد": "New consultation", "الملف": "File", "إعادة كشف": "Follow-up", "في الكشف": "In consultation", "استكمال الكشف": "Resume consultation", "بدء الكشف": "Start consultation", "وصل": "Arrived", "محجوز": "Booked", "المواعيد الجاية": "Upcoming appointments", "← كل المرضى": "← All patients", "رقم الملف:": "File number:", "أنثى": "Female", "ذكر": "Male", "+ كشف جديد": "+ New consultation", "تعديل البيانات": "Edit details", "عدد الزيارات": "Visits", "إجمالي المدفوع": "Total paid", "كل الفواتير المحصلة": "all collected invoices", "مستحق عليه": "Outstanding", "مفيش متأخرات": "nothing overdue", "مواعيد قادمة": "Upcoming appointments", "تاريخ الزيارات": "Visit history", "مدفوع": "Paid", "الشكوى:": "Complaint:", "التشخيص:": "Diagnosis:", "العلاج:": "Treatment:", "الروشتة:": "Prescription:", "مفيش ملاحظات مسجلة": "No notes recorded", "أسبوع كامل في شاشة واحدة. دوس على أي خانة فاضية تحجز فيها، أو على اسم مريض تفتح ملفه.": "A full week on one screen. Tap any empty slot to book it, or a patient name to open their file.", "الأسبوع اللي فات": "Last week", "الأسبوع ده": "This week", "الأسبوع الجاي": "Next week", "الساعة": "Time", "ملغي": "Cancelled", "اختار اليوم وشوف الحجز، وسجّل وصول المريض وابدأ الكشف.": "Pick a day, see the bookings, check patients in and start the consultation.", "كل الأطباء": "All doctors", "كل الحالات": "All statuses", "المريض": "Patient", "الدكتور": "Doctor", "الخدمة": "Service", "الحالة": "Status", "اليوم": "Today", "رقم الملف": "File no.", "السن": "Age", "زيارات": "Visits", "آخر زيارة": "Last visit", "حساسية": "Allergy", "ابحث بالاسم / الموبايل / رقم الملف…": "Search by name / mobile / file no.…", "تحذير طبي:": "Medical alert:", "حساسية من البنسلين": "Penicillin allergy", "ابحث برقم الفاتورة أو اسم المريض…": "Search by invoice number or patient name…", "بكره مين عنده موعد، ومين بقاله فترة مجاش — والرسالة جاهزة تتبعت واتساب بضغطة.": "Who is booked tomorrow, and who hasn't been in for a while — with the message ready to send on WhatsApp in one tap.", "مواعيد بكره (4)": "Tomorrow's appointments (4)", "واتساب": "WhatsApp", "نسخ": "Copy", "إعادة استدعاء — بقالهم أكتر من 90 يوم": "Recall — away for more than 90 days", "عدد الأيام": "Days", "آخر تشخيص": "Last diagnosis", "مفيش مرضى محتاجين استدعاء": "No patients need a recall", "الرسالة بتتفتح في واتساب وانت اللي بتبعت — السيستم مابيبعتش حاجة لوحده.": "The message opens in WhatsApp and you send it — the system never sends anything on its own.", "حساب اليوم كله: كام مريض، كام فاتورة، والكاش اللي في الدرج في الآخر.": "The whole day in numbers: how many patients, how many invoices, and the cash in the drawer at the end.", "كشوف اليوم": "Today's consultations", "مريض دخل الكشف": "patients seen", "إيراد اليوم": "Today's revenue", "كارت ومحفظة": "Card and wallet", "على الحساب البنكي": "to the bank account", "فواتير النهاردة": "Today's invoices", "الوقت": "Time", "تقفيل الخزنة": "Cash close", "كاش بداية اليوم في الدرج": "Opening cash in the drawer", "الكاش اللي عدته دلوقتي": "Cash you just counted", "اقفل اليوم": "Close the day", "أيام اتقفلت": "Days closed", "كشوف": "Consultations", "إيراد": "Revenue", "مفيش أيام مقفولة لسه": "No days closed yet", "بيانات الفريق والخدمات وأسعارها — بتظهر في الحجز والكشف.": "Team details, services and prices — these show up in booking and consultation.", "+ دكتور": "+ Doctor", "+ خدمة": "+ Service", "الأطباء": "Doctors", "الخدمات والأسعار": "Services and prices", "تخطيط علاج": "Treatment planning", "تعديل دكتور": "Edit doctor", "التخصص": "Specialty", "أيام العمل": "Working days", "ساعات العمل": "Working hours", "أداء العيادة: كشوفات، إيراد، خدمات وأطباء.": "Clinic performance: consultations, revenue, services and doctors.", "إجمالي الإيراد": "Total revenue", "متوسط الكشف": "Average visit", "لكل زيارة": "per visit", "مواعيد ملغية": "Cancelled appointments", "مرضى مسجلين": "Registered patients", "ملفات نشطة": "active files", "الإيراد آخر 7 أيام": "Revenue, last 7 days", "الإيراد بالخدمة": "Revenue by service", "كشوفات كل دكتور": "Consultations per doctor", "كشوفات": "Consultations", "أسنان": "Dentistry", "جلدية": "Dermatology", "أطفال": "Pediatrics", "نورهان عادل": "Nourhan Adel", "كريم مصطفى": "Karim Mostafa", "هدى السيد": "Hoda El-Sayed", "أحمد جمال": "Ahmed Gamal", "مريم حسن": "Mariam Hassan", "عمر خالد": "Omar Khaled", "فاطمة عبد الرحمن": "Fatma Abdel Rahman", "يوسف الشريف": "Youssef El-Sherif", "محمد سيد": "Mohamed Said", "سارة إبراهيم": "Sara Ibrahim", "فاطمة عبد": "Fatma Abd", "محمد سيد أحمد": "Mohamed Said Ahmed", "زياد طارق": "Ziad Tarek", "لمياء فؤاد": "Lamia Fouad", "د. أحمد فتحي": "Dr. Ahmed Fathy", "د. منى شاكر": "Dr. Mona Shaker", "د. كريم عبد الله": "Dr. Karim Abdallah", "حشو أسنان": "Dental filling", "تنظيف وتلميع": "Cleaning and polishing", "خلع سن": "Tooth extraction", "جلسة جلدية": "Dermatology session", "متابعة أطفال": "Pediatric follow-up", "ألم في الضرس السفلي من يومين": "Pain in the lower molar for two days", "تسوس متوسط في الضرس الثاني": "Moderate decay in the second molar", "حشو كومبوزيت + مسكن": "Composite filling + painkiller", "بروفين 400 — قرص كل 12 ساعة — 5 أيام": "Brufen 400 — one tablet every 12 hours — 5 days", "تسوس في سن أمامي": "Decay in a front tooth", "تسوس سطحي": "Surface decay", "تنظيف وحشو تجميلي": "Cleaning and a cosmetic filling", "أوجمنتين 1 جم — قرص كل 12 ساعة — 7 أيام": "Augmentin 1 g — one tablet every 12 hours — 7 days", "باراسيتامول 500 — قرص عند اللزوم — 5 أيام": "Paracetamol 500 — one tablet when needed — 5 days", "حكة جلدية متكررة": "Recurring skin itch", "أكزيما جلدية": "Eczema", "مرطب طبي + مضاد هيستامين": "Medical moisturizer + antihistamine", "ألم في الضرس السفلي": "Pain in the lower molar", "تسوس عميق يحتاج حشو": "Deep decay needing a filling", "متابعة دورية": "Routine follow-up", "تسوس سطحي في سن أمامي": "Surface decay in a front tooth", "المنتزه — الإسكندرية": "El Montazah — Alexandria", "سيدي بشر — الإسكندرية": "Sidi Bishr — Alexandria", "أسنان — السبت — الخميس — 4 م — 10 م": "Dentistry — Sat — Thu — 4 PM — 10 PM", "جلدية — الأحد — الأربعاء — 2 م — 8 م": "Dermatology — Sun — Wed — 2 PM — 8 PM", "أطفال — السبت — الجمعة — 10 ص — 4 م": "Pediatrics — Sat — Fri — 10 AM — 4 PM", "السبت — الخميس": "Sat — Thu", "4 م — 10 م": "4 PM — 10 PM", "10 ص — 4 م": "10 AM — 4 PM", "2 م — 8 م": "2 PM — 8 PM", "أ": "A", "ك": "K", "ن": "N", "م": "M", "س": "S", "آخر 30 يوم": "Last 30 days", "آخر 7 أيام": "Last 7 days", "آخر الفواتير": "Latest invoices", "أبريل": "April", "أحمد محمود": "Ahmed Mahmoud", "أرز مصري 1 كجم": "Egyptian rice 1 kg", "أرقام الفترة اللي تختارها، مبيعات وأرباح وأكثر الأصناف.": "Figures for the period you pick: sales, profit and top items.", "أصناف اتظبطت": "Items adjusted", "أصناف تحت الحد": "Items below minimum", "أضف صنف": "Add item", "أغسطس": "August", "أفضل الأصناف": "Best-selling items", "أقسام السيستم": "System sections", "أكبر العملاء": "Top customers", "أكتوبر": "October", "ألبان": "Dairy", "إتمام البيع": "Complete sale", "إجمالي الشراء": "Purchase total", "إجمالي الفاتورة": "Invoice total", "إجمالي المبيعات": "Total sales", "إجمالي المشتريات": "Total purchases", "إغلاق": "Close", "إلغاء": "Cancel", "ابحث باسم الصنف": "Search by item name", "ابحث باسم المنتج": "Search by product name", "ابحث باسم المنتج أو التصنيف": "Search by product or category", "ابحث بالاسم أو رقم الموبايل": "Search by name or mobile", "ابحث برقم الفاتورة أو اسم العميل": "Search by invoice number or customer", "ابدأ الوردية": "Start shift", "اتبيع": "Sold", "اختار الفاتورة الأصلية، حدد الكمية اللي رجعت، والبضاعة ترجع للمخزن والمبلغ يتحسب مرتجع.": "Pick the original invoice, set the quantity coming back, and the goods return to stock while the amount is recorded as a refund.", "اختار منتج من القايمة يتحط هنا.": "Pick a product from the list to add it here.", "اسم المنتج": "Product name", "اسم المورد": "Supplier name", "اعتماد الجرد": "Approve stocktake", "اعمل مورد الأول": "Add a supplier first", "افتح وردية": "Open a shift", "افتح وردية في أول اليوم، وفي الآخر اكتب الكاش اللي في الدرج وشوف الفرق.": "Open a shift at the start of the day, then enter the cash in the drawer at the end and see the difference.", "اقفل الوردية": "Close shift", "اكتب اسم العميل": "Enter the customer name", "اكتب اسم المنتج": "Enter the product name", "اكتب اسم المورد": "Enter the supplier name", "اكتب الكاش اللي بدأت بيه في الدرج. السيستم هيتابع معاك المبيعات والمرتجعات لحد ما تقفل.": "Enter the cash you started with in the drawer. The system tracks sales and refunds until you close.", "اكتب الكمية اللي عددتها على الرف، والسيستم يقولك الفرق ويظبط المخزون بعد ما تعتمد الجرد.": "Enter the quantity you counted on the shelf; the system shows the difference and adjusts stock once you approve.", "الأحد": "Sunday", "الأربعاء": "Wednesday", "الأصناف": "Items", "الأكثر مبيعًا (7 أيام)": "Best sellers (7 days)", "الإجمالي": "Total", "الإجمالي قبل الخصم": "Total before discount", "الإجمالي:": "Total:", "الاثنين": "Monday", "الاسم": "Name", "الباقي": "Remaining", "الباقي عليه": "Balance due", "التاريخ": "Date", "التاريخ:": "Date:", "التصنيف": "Category", "التقارير": "Reports", "التكلفة": "Cost", "التليفون": "Phone", "الثلاثاء": "Tuesday", "الجرد": "Stocktake", "الجمعة": "Friday", "الخصم": "Discount", "الخميس": "Thursday", "الدفع": "Payment", "الربح التقديري": "Estimated profit", "السبت": "Saturday", "السعر": "Price", "الصنف": "Item", "العجمي": "El Agamy", "العملاء": "Customers", "العميل": "Customer", "العميل:": "Customer:", "العنوان": "Address", "الفاتورة": "Invoice", "الفاتورة الحالية": "Current invoice", "الفاتورة فاضية.": "The invoice is empty.", "الفرق": "Difference", "الفرق بينهم هو العجز أو الزيادة.": "The gap between them is the shortage or surplus.", "الفواتير": "Invoices", "القسم": "Section", "الكاش اللي عدته في الدرج": "Cash you counted in the drawer", "الكمية": "Quantity", "الكمية المعدودة": "Counted quantity", "اللي عددته": "Counted", "المبلغ": "Amount", "المبلغ اللي هيتدفع للمورد": "Amount to pay the supplier", "المبيعات يوم بيوم": "Sales by day", "المتاح في المخزن": "Available in stock", "المتوقع": "Expected", "المتوقع في الدرج": "Expected in drawer", "المخزون": "Stock", "المخزون اتغير، راجع الكميات": "Stock changed, review the quantities", "المخزون خلص:": "Out of stock:", "المدفوع": "Paid", "المدفوع للمورد دلوقتي": "Paid to the supplier now", "المراعي مصر": "Almarai Egypt", "المرتجع": "Return", "المرتجعات": "Returns", "المرتجعات المسجلة": "Recorded returns", "المطلوب": "Required", "المعدود": "Counted", "المنتج": "Product", "المنتجات": "Products", "المنتجات والمخزون": "Products & stock", "المنتزه": "El Montazah", "المنطقة الصناعية": "Industrial zone", "الموبايل": "Mobile", "المورد": "Supplier", "الموردين": "Suppliers", "الموردين والمشتريات": "Suppliers & purchases", "الموقع": "Website", "النسبة": "Share", "النهاردة": "Today", "الوردية": "Shift", "الوردية اتفتحت": "Shift opened", "الوردية والكاش": "Shift & cash", "الوردية وتقفيل الكاش": "Shift & cash close", "باقي": "Remaining", "بحث": "Search", "بحث في الفواتير": "Search invoices", "بحث في المنتجات": "Search products", "بداية": "Opening", "بس": "only", "بسعر الشراء": "at cost price", "بضاعة قاربت على النفاد": "Items running low", "بعد خصم التكلفة": "after cost", "بقالة جافة": "Dry goods", "بيبسي 1 لتر": "Pepsi 1 L", "تأكيد المخزون": "Confirm stock", "تأكيد المرتجع": "Confirm return", "تبديل بين السيستمات": "Switch between systems", "تصفير البيانات": "Reset data", "تصفير البيانات — رجوع للبيانات التجريبية": "Reset data — back to the demo data", "تعتمد الجرد؟": "Approve the stocktake?", "تعديل": "Edit", "تعديل عميل": "Edit customer", "تعديل منتج": "Edit product", "تعديل مورد": "Edit supplier", "تفريغ الفاتورة": "Clear invoice", "تقفل الوردية؟": "Close the shift?", "تقفيل الوردية": "Shift close", "تقفيل وردية": "Closing shift", "تقليل": "Decrease", "تم إضافة المنتج": "Product added", "تم اعتماد الجرد — المخزون اتظبط": "Stocktake approved — stock adjusted", "تم البيع —": "Sale complete —", "تم الحفظ": "Saved", "تم المرتجع —": "Return recorded —", "تم المسح": "Deleted", "تم تسجيل دفعة": "Payment recorded", "تم تعديل المنتج": "Product updated", "تم حفظ المورد": "Supplier saved", "تم حفظ فاتورة المشتريات — المخزون اتزود": "Purchase invoice saved — stock increased", "تم مسح الفاتورة ورجوع المخزون": "Invoice deleted and stock restored", "تم مسح المرتجع": "Return deleted", "تمام": "Done", "تمسح": "Delete", "تمسح العميل": "Delete customer", "تمسح الفاتورة": "Delete invoice", "تمسح المرتجع": "Delete return", "توريد كل يوم أحد": "Delivers every Sunday", "ج.م": "EGP", "جبنة رومي (كيلو)": "Roumy cheese (kg)", "جرد المخزون": "Stocktake", "جردات اتعملت": "Completed stocktakes", "حد التنبيه (أقل كام يظهر تحذير)": "Alert level (warn below)", "حدد كمية واحدة على الأقل": "Pick at least one quantity", "حفظ": "Save", "حفظ الفاتورة": "Save invoice", "خصم": "Discount", "خلص": "Done", "خلص من المخزن": "Out of stock", "دفع 30 يوم": "30-day payment terms", "دوس على المنتج يتحط في الفاتورة، وبعدين إتمام البيع.": "Tap a product to add it to the invoice, then complete the sale.", "ديسمبر": "December", "رجعت البيانات التجريبية": "Demo data restored", "رقم الفاتورة أو اسم العميل": "Invoice number or customer name", "زبادي المراعي 170 جم": "Almarai yoghurt 170 g", "زيادة": "Increase", "زيت عافية 1 لتر": "Afia oil 1 L", "سارة علي": "Sara Ali", "سبتمبر": "September", "سداد": "Pay", "سعر البيع": "Sale price", "سعر البيع لازم يكون أكبر من صفر": "Sale price must be greater than zero", "سعر الشراء": "Purchase price", "سكر 1 كجم": "Sugar 1 kg", "سناكس": "Snacks", "سهلي سيلز": "Sahly Sales", "سهلي سيلز — سيستم إدارة المبيعات": "Sahly Sales — sales management system", "سهلي ماركت": "Sahly Market", "سيب الخانة فاضية لو الصنف مش موجود في الرف اللي بتعده، والسيستم هيحسبه زي ما هو.": "Leave the box empty if the item is not on the shelf you are counting; the system keeps it as it is.", "سيدي بشر": "Sidi Bishr", "سيستم إدارة المبيعات": "Sales management system", "سيستم سيلز": "Sales system", "سيستم عيادات": "Clinic system", "سيستم مبيعات كامل: نقطة بيع، مخزون، عملاء، فواتير وتقارير يومية — نسخة تجريبية من سهلي ويب.": "Complete sales system: POS, stock, customers, invoices and daily reports — a demo by Sahly Web.", "شارع 30 - المعمورة": "30 St. — Maamoura", "شاي العروسة 250 جم": "El Arosa tea 250 g", "شركة النور للبقالة الجافة": "Al Nour Dry Goods", "شركة النور للتوريدات": "Al Nour Supplies", "شركة جهينة للتوزيع": "Juhayna Distribution", "شكرًا لتعاملكم مع سهلي ماركت — الفاتورة دي تجريبية من سيستم سهلي سيلز": "Thank you for shopping at Sahly Market — this invoice is a demo from Sahly Sales", "شوكولاتة جالاكسي": "Galaxy chocolate", "شيبسي كبير": "Chips (large)", "صابون سائل 500 مل": "Liquid soap 500 ml", "صنف": "item", "صنف هيتظبط على الكمية اللي عددتها.": "items will be set to the quantity you counted.", "طباعة": "Print", "طرق الدفع": "Payment methods", "طريقة الدفع": "Payment method", "طريقة الدفع:": "Payment method:", "عام": "General", "عدد الأصناف": "Number of items", "عدد الفواتير": "Number of invoices", "عدد الموردين": "Number of suppliers", "عرض": "View", "على المتصفح": "in your browser", "عميل جديد": "New customer", "عميل مسجل.": "customers registered.", "عميل نقدي": "Cash customer", "عناية": "Personal care", "عنده": "has", "فاتورة": "invoice", "فاتورة جديدة": "New invoice", "فاتورة مسجلة.": "invoices recorded.", "فاتورة مشتريات": "Purchase invoice", "فاتورة مشتريات جديدة": "New purchase invoice", "فبراير": "February", "فتحت": "Opened", "فرع المعمورة — الإسكندرية": "Maamoura branch — Alexandria", "فرق القيمة": "Value difference", "فواتير": "invoices", "فواتير المشتريات": "Purchase invoices", "فواتير تعمل عليها مرتجع": "Invoices you can return against", "فواتير على آخر 7 أيام": "Invoices for the last 7 days", "في السيستم": "In system", "في الفترة": "in the period", "في المخزن": "in stock", "قطعة": "pcs", "قفلت": "Closed", "قيمة البيع": "Sales value", "قيمة الفرق": "Difference value", "قيمة المخزن": "Stock value", "قيمة المخزون": "Stock value", "قيمة المخزون بالتكلفة": "Stock value at cost", "قيمة المرتجع": "Refund value", "كارت": "Card", "كاش": "Cash", "كاش بداية الوردية": "Opening cash", "كل البيانات محفوظة في المتصفح بتاعك، تقدر تضيف وتعدل وتمسح براحتك. مفيش سيرفر ولا تكلفة.": "All data is saved in your own browser; add, edit and delete freely. No server, no cost.", "كل التصنيفات": "All categories", "كل الفترة": "All time", "كل الفواتير": "All invoices", "كل فاتورة مشتريات بتزود المخزون وبتتسجل على المورد، والباقي عليه يبان في نفس الشاشة.": "Every purchase invoice raises stock and is recorded against the supplier, with the balance due on the same screen.", "كمية المرتجع": "Return quantity", "لازم صنف واحد على الأقل": "At least one item is required", "لبن جهينة 1 لتر": "Juhayna milk 1 L", "لسه ما اتدفعش": "Not paid yet", "لسه مفيش مبيعات": "No sales yet", "لكل فاتورة": "per invoice", "لو الفاتورة كان عليها خصم، المبلغ بيرجع بنفس نسبة الخصم.": "If the invoice had a discount, the refund follows the same discount ratio.", "لوحة التحكم": "Dashboard", "مارس": "March", "مايو": "May", "مبيعات": "Sales", "مبيعات آخر 7 أيام": "Sales in the last 7 days", "مبيعات النهاردة": "Today's sales", "مبيعات الوردية": "Shift sales", "مبيعات الوردية حسب طريقة الدفع": "Shift sales by payment method", "متاح": "Available", "متاح للمرتجع": "Available to return", "متوسط الفاتورة": "Average invoice", "مثال: شركة جهينة للتوزيع": "e.g. Juhayna Distribution", "مثال: لبن جهينة 1 لتر": "e.g. Juhayna milk 1 L", "محتاجة طلب": "need reordering", "محفظة": "Wallet", "محمد عبد الله": "Mohamed Abdallah", "مرتجع": "Return", "مرتجع بالكامل": "Fully returned", "مرتجع على فاتورة": "Return against invoice", "مرتجعات": "Returns", "مرتجعات الوردية": "Shift refunds", "مرتجعات كاش": "Cash refunds", "مستحق للموردين": "Due to suppliers", "مسح": "Delete", "مسح الفاتورة": "Delete invoice", "مسددة": "Paid", "مش قادر أحفظ في المتصفح": "Cannot save in this browser", "مش قادر: البضاعة دي اتباعت تاني": "Cannot: this stock was sold again", "مشروبات": "Beverages", "معجون أسنان سيجنال": "Signal toothpaste", "مفيش أصناف بالبحث ده": "No items match this search", "مفيش أصناف بكميات": "No items with quantities", "مفيش جردات لسه": "No stocktakes yet", "مفيش عملاء": "No customers", "مفيش فروق تتسجل — اكتب الكميات اللي عددتها": "No differences to record — enter the counted quantities", "مفيش فواتير": "No invoices", "مفيش فواتير بالبحث ده": "No invoices match this search", "مفيش فواتير في الفترة دي": "No invoices in this period", "مفيش فواتير مشتريات": "No purchase invoices", "مفيش مبيعات في الفترة دي": "No sales in this period", "مفيش مرتجعات لسه": "No returns yet", "مفيش منتج بالاسم ده. تقدر تضيفه من صفحة المنتجات.": "No product with that name. You can add it from the Products page.", "مفيش موردين": "No suppliers", "مفيش نتايج": "No results", "مفيش ورديات مقفولة لسه": "No closed shifts yet", "مفيش وردية مفتوحة": "No open shift", "مكرونة إيطالية 400 جم": "Italian pasta 400 g", "ملاحظات": "Notes", "من الدرج": "from the drawer", "من المنتجات؟": "from Products?", "مناديل ورقية 200": "Tissues 200", "منتج": "product", "منتج جديد": "New product", "منزل": "Household", "منى سعيد": "Mona Said", "مورد جديد": "New supplier", "مورد مسجل": "suppliers registered", "مياه معدنية 1.5 لتر": "Mineral water 1.5 L", "ميعاد التوريد، شروط الدفع": "Delivery day, payment terms", "نسخة تجريبية": "Demo version", "نسكافيه جولد 100 جم": "Nescafe Gold 100 g", "نظرة سريعة على شغل النهاردة والأسبوع.": "A quick look at today and the week.", "نقطة البيع": "Point of sale", "نوفمبر": "November", "هترجع كل البيانات التجريبية الأصلية وتمسح أي تعديل عملته. تمام؟": "This restores the original demo data and removes any changes you made. Continue?", "والمعدود": "and counted", "ورديات اتقفلت": "Closed shifts", "وردية مفتوحة من": "Shift open since", "يناير": "January", "يوليو": "July", "يونيليفر مشرق": "Unilever Mashreq", "يونيو": "June", "ابحث باسم المنتج…": "Search products…", "ابحث باسم المنتج أو التصنيف…": "Search by name or category…", "ابحث بالاسم أو رقم الموبايل…": "Search by name or mobile…", "ابحث برقم الفاتورة أو اسم العميل…": "Search by invoice no. or customer…", "رقم الفاتورة أو اسم العميل…": "Invoice no. or customer…", "ميعاد التوريد، شروط الدفع…": "Delivery time, payment terms…", "ابحث باسم الصنف…": "Search items…", "اللغة / Language": "Language", "اللغة": "Language", "أحد": "Sun", "اثنين": "Mon", "ثلاثاء": "Tue", "أربعاء": "Wed", "خميس": "Thu", "جمعة": "Fri", "سبت": "Sat", "ابحث بالاسم أو رقم الموبايل أو رقم الملف.": "search by name, mobile or file number.", "كل كشف بيعمل فاتورة تلقائي.": "every consultation creates an invoice automatically.", "ابحث بالاسم أو رقم الموبايل أو رقم الملف…": "Search by name, mobile or file number…", "وصول": "Check in", "مدفوعة": "Paid"};
  var LS = 'sahly_lang';
  var lang = 'ar';
  try { lang = localStorage.getItem(LS) || 'ar'; } catch (e) {}
  if (lang !== 'ar' && lang !== 'en') lang = 'ar';
  var AR_MON = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var EN_MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var AR_DAY = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  var EN_DAY = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var rerender = null;
  var origTitle = null;

  var RULES = [
    [/^(\d+) (يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر) (\d{4})$/, function (m) {
      return m[1] + ' ' + EN_MON[AR_MON.indexOf(m[2])] + ' ' + m[3];
    }],
    [/^(\d+) (يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)$/, function (m) {
      return m[1] + ' ' + EN_MON[AR_MON.indexOf(m[2])];
    }],
    [/^(\d+) في الانتظار$/, '$1 waiting'],
    [/^(\d+) موعد خلص من (\d+)$/, '$1 of $2 done'],
    [/^إجمالي (\d+) مريض$/, '$1 patients total'],
    [/^(\d+) كشف إجمالي$/, '$1 visits total'],
    [/^(\d+) ملف مريض — (.+)$/, function (m) { return m[1] + ' patient files — ' + tr(m[2]); }],
    [/^(\d+) ملف مريض$/, '$1 patient files'],
    [/^(\d+) فاتورة — (.+)$/, function (m) { return m[1] + ' invoices — ' + tr(m[2]); }],
    [/^(\d+) كشف$/, '$1 visits'],
    [/^(\d+) فاتورة$/, '$1 invoices'],
    [/^(\d+) موعد$/, '$1 appointments'],
    [/^(\d+) مريض$/, '$1 patients'],
    [/^(\d+) سنة$/, '$1 years'],
    [/^(\d+) دقيقة$/, '$1 min'],
    [/^من (\d+) موعد$/, 'of $1 appointments'],
    [/^مستحق (EGP [\d,\.]+)$/, 'Due $1'],
    [/^المتوقع في الدرج = كاش بداية اليوم \+ مبيعات الكاش \((EGP [\d,\.]+)\)\.$/, 'Expected in the drawer = opening cash + cash sales ($1).'],
    [/^(\d+) ص$/, '$1 AM'],
    [/^(\d+) م$/, '$1 PM'],
    [/^آخر زيارة (.+)$/, 'Last visit $1'],
    [/^(الأحد|الاثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت)$/, function (m) {
      return EN_DAY[AR_DAY.indexOf(m[1])];
    }],
    [/^(الأحد|الاثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت) (.+)$/, function (m) {
      return EN_DAY[AR_DAY.indexOf(m[1])] + ' ' + m[2];
    }],
    [/^([\d,\.]+) فاتورة مسجلة\.$/, '$1 invoices recorded.'],
    [/^([\d,\.]+) عميل مسجل\.$/, '$1 customers registered.'],
    [/^([\d,\.]+) مورد مسجل$/, '$1 suppliers registered'],
    [/^([\d,\.]+) صنف$/, '$1 items'],
    [/^([\d,\.]+) فاتورة$/, '$1 invoices'],
    [/^([\d,\.]+) مرتجع$/, '$1 returns'],
    [/^([\d,\.]+) منتج$/, '$1 products'],
    [/^([\d,\.]+) صنف هيتظبط على الكمية اللي عددتها\.$/, '$1 items will be set to the quantity you counted.'],
    [/^المتاح في المخزن ([\d,\.]+) بس$/, 'Only $1 in stock'],
    [/^تم البيع — (.+)$/, 'Sale complete — $1'],
    [/^تم المرتجع — (.+) بمبلغ (.+)$/, 'Return recorded — $1 for $2'],
    [/^تم تسجيل دفعة (.+)$/, 'Payment of $1 recorded'],
    [/^(الأحد|الاثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت) — (.+)$/, function (m) {
      return EN_DAY[AR_DAY.indexOf(m[1])] + ' — ' + m[2];
    }],
    [/^من (.+)$/, 'from $1'],
    [/^([\d,\.]+) بس$/, 'only $1'],
    [/^متاح ([\d,\.]+)$/, 'In stock $1'],
    [/^باقي ([\d,\.]+)$/, '$1 left'],
    [/^([\d,\.]+) قطعة$/, '$1 units'],
    [/^([\d,\.]+) — قارب$/, '$1 — low'],
    [/^قيمة المخزن (EGP [\d,\.]+)$/, 'Stock value $1'],
    [/^سداد (EGP [\d,\.]+)$/, 'Pay $1'],
    [/^\+ منتج جديد$/, '+ New product'],
    [/^\+ عميل جديد$/, '+ New customer'],
    [/^([\d,\.]+) منتج — التكلفة والقيمة بتتحدث مع كل بيعة\.$/, '$1 products — cost and value update with every sale.'],
    [/^فاتورة ((?:INV|RET)-.+)$/, 'Invoice $1'],
    [/^مرتجع ((?:INV|RET)-.+)$/, 'Return $1'],
    [/^(.+) — (.+)$/, function (m) {
      var parts = String(m[0]).split(' — ');
      var out = parts.map(function (p) { return tr(p); });
      var joined = out.join(' — ');
      return joined === m[0] ? m[0] : joined;
    }]
  ];

  function tr(s) {
    if (!s) return s;
    var key = String(s).replace(/\s+/g, ' ').trim();
    if (!key) return s;
    if (Object.prototype.hasOwnProperty.call(D, key)) return D[key];
    for (var i = 0; i < RULES.length; i++) {
      var m = key.match(RULES[i][0]);
      if (m) {
        var rep = RULES[i][1];
        if (typeof rep === 'function') return rep(m);
        return rep.replace(/\$(\d)/g, function (_, d) { return m[+d]; });
      }
    }
    return s;
  }

  var ORIG = (typeof WeakMap !== 'undefined') ? new WeakMap() : null;
  function remember(node, val) { if (ORIG && !ORIG.has(node)) ORIG.set(node, val); }
  function rememberAttr(el, name, val) {
    if (!el.__saAttr) { try { el.__saAttr = {}; } catch (e) { return; } }
    if (!(name in el.__saAttr)) el.__saAttr[name] = val;
  }
  function restoreAll(root) {
    if (!ORIG) return;
    var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) { if (ORIG.has(n)) n.nodeValue = ORIG.get(n); }
    var els = (root || document.body).querySelectorAll('*');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.__saAttr) for (var k in el.__saAttr) { try { el.setAttribute(k, el.__saAttr[k]); } catch (e) {} }
      if (el.nodeName === 'INPUT' && el.__saVal !== undefined) { el.value = el.__saVal; }
    }
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      var p = node.parentNode;
      if (!p || SKIP[p.nodeName]) return;
      var t = node.nodeValue;
      if (!t || !/[\u0600-\u06FF]/.test(t)) return;
      var m = t.match(/^(\s*)([\s\S]*?)(\s*)$/);
      var out = tr(m[2]);
      if (out !== m[2]) { remember(node, t); node.nodeValue = m[1] + out + m[3]; }
      return;
    }
    if (node.nodeType !== 1) return;
    if (SKIP[node.nodeName]) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = node.getAttribute && node.getAttribute(ATTRS[i]);
      if (a && /[\u0600-\u06FF]/.test(a)) {
        var v = tr(a);
        if (v !== a) { rememberAttr(node, ATTRS[i], a); node.setAttribute(ATTRS[i], v); }
      }
    }
    if (node.nodeName === 'INPUT' && (node.type === 'button' || node.type === 'submit')) {
      var val = node.value;
      if (val && /[\u0600-\u06FF]/.test(val)) { var nv = tr(val); if (nv !== val) { if (node.__saVal === undefined) node.__saVal = val; node.value = nv; } }
    }
    var kids = node.childNodes;
    for (var k = 0; k < kids.length; k++) walk(kids[k]);
  }

  var pending = [];
  var queued = false;
  function schedule(root) {
    if (root) pending.push(root);
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      var list = pending; pending = [];
      for (var i = 0; i < list.length; i++) { try { walk(list[i]); } catch (e) {} }
    });
  }

  var SA = {
    lang: function () { return lang; },
    isEn: function () { return lang === 'en'; },
    isAr: function () { return lang === 'ar'; },
    t: tr,
    num: function (n) { return Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }); },
    money: function (n) { var s = SA.num(n); return lang === 'en' ? 'EGP ' + s : s + ' ج.م'; },
    date: function (iso) {
      var d = new Date(iso);
      if (lang === 'en') return d.getDate() + ' ' + EN_MON[d.getMonth()] + ' ' + d.getFullYear();
      return d.getDate() + ' ' + AR_MON[d.getMonth()] + ' ' + d.getFullYear();
    },
    dateShort: function (iso) {
      var d = new Date(iso);
      if (lang === 'en') return d.getDate() + ' ' + EN_MON[d.getMonth()];
      return d.getDate() + ' ' + AR_MON[d.getMonth()];
    },
    time: function (iso) {
      var d = new Date(iso), h = d.getHours(), mi = String(d.getMinutes()).padStart(2, '0');
      if (lang === 'en') { var ap = h < 12 ? 'AM' : 'PM'; var hh = h % 12; if (hh === 0) hh = 12; return hh + ':' + mi + ' ' + ap; }
      var a2 = h < 12 ? 'ص' : 'م'; var h2 = h % 12; if (h2 === 0) h2 = 12;
      return h2 + ':' + mi + ' ' + a2;
    },
    dayName: function (i) { return lang === 'en' ? EN_DAY[i] : AR_DAY[i]; },
    monthName: function (i) { return lang === 'en' ? EN_MON[i] : AR_MON[i]; },
    apply: function (root) { if (lang !== 'en') return; walk(root || document.body); },
    setLang: function (l) {
      lang = (l === 'en' ? 'en' : 'ar');
      try { localStorage.setItem(LS, lang); } catch (e) {}
      applyLangAttr();
      if (rerender) rerender();
      if (lang === 'ar') restoreAll(document.body); else schedule(document.body);
      syncBtns();
      if (origTitle !== null) document.title = lang === 'en' ? tr(origTitle) : origTitle;
    },
    toggle: function () { SA.setLang(lang === 'en' ? 'ar' : 'en'); },
    init: function (opts) {
      rerender = (opts && opts.rerender) || null;
      origTitle = document.title;
      applyLangAttr();
      syncBtns();
      if (lang === 'en') document.title = tr(origTitle);
      if (lang === 'en') schedule(document.body);
      var mo = new MutationObserver(function (muts) {
        if (lang !== 'en') return;
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === 'attributes') {
          schedule(m.target);
        } else if (m.type === 'childList') {
            for (var j = 0; j < m.addedNodes.length; j++) schedule(m.addedNodes[j]);
          } else if (m.type === 'characterData') {
            schedule(m.target.parentNode || m.target);
          }
        }
      });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label', 'alt'] });
    }
  };

  function syncBtns() {
    var label = lang === 'en' ? 'العربية' : 'English';
    var list = document.querySelectorAll('.langbtn, #langBtn');
    for (var i = 0; i < list.length; i++) list[i].textContent = label;
  }

  function applyLangAttr() {
    var h = document.documentElement;
    h.setAttribute('lang', lang);
    h.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');
    if (document.body) document.body.classList.toggle('en', lang === 'en');
  }

  window.SA = SA;
})();
