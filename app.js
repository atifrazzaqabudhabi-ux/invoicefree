// ================================
// INVOICEFREE - app.js
// Day 6 - Live Calculator
// ================================

// Set today's date automatically
// ================================
// CURRENCY & TAX DATA
// ================================
const currencyData = {
    AED: { symbol: 'AED', sign: 'د.إ', tax: 5,  name: 'UAE Dirham' },
    USD: { symbol: 'USD', sign: '$',    tax: 0,  name: 'US Dollar' },
    SAR: { symbol: 'SAR', sign: '﷼',   tax: 15, name: 'Saudi Riyal' },
    PKR: { symbol: 'PKR', sign: '₨',   tax: 18, name: 'Pakistani Rupee' },
    INR: { symbol: 'INR', sign: '₹',   tax: 18, name: 'Indian Rupee' },
    EUR: { symbol: 'EUR', sign: '€',   tax: 20, name: 'Euro' },
    GBP: { symbol: 'GBP', sign: '£',   tax: 20, name: 'British Pound' },
    BDT: { symbol: 'BDT', sign: '৳',   tax: 15, name: 'Bangladeshi Taka' },
    EGP: { symbol: 'EGP', sign: 'E£',  tax: 14, name: 'Egyptian Pound' },
    TRY: { symbol: 'TRY', sign: '₺',   tax: 20, name: 'Turkish Lira' },
    QAR: { symbol: 'QAR', sign: 'ر.ق', tax: 0,  name: 'Qatari Riyal' },
    KWD: { symbol: 'KWD', sign: 'د.ك', tax: 0,  name: 'Kuwaiti Dinar' },
    OMR: { symbol: 'OMR', sign: 'ر.ع', tax: 5,  name: 'Omani Rial' },
    BHD: { symbol: 'BHD', sign: 'BD',  tax: 10, name: 'Bahraini Dinar' },
    MYR: { symbol: 'MYR', sign: 'RM',  tax: 8,  name: 'Malaysian Ringgit' },
    IDR: { symbol: 'IDR', sign: 'Rp',  tax: 11, name: 'Indonesian Rupiah' },
};

window.onload = function() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('invoiceDate').value = today;
    addItem();
    updatePreview();
};

// When currency changes — auto update tax rate
function onCurrencyChange() {
    const currency = document.getElementById('currency').value;
    const data = currencyData[currency];
    if (data) {
        // Auto set tax rate
        document.getElementById('vatRate').value = data.tax;

        // Show currency symbol hint
        const hint = document.getElementById('currencyHint');
        if (hint) {
            hint.textContent = data.sign + ' — ' + data.name;
        }
    }
    calculate();
}

// Get current currency sign
function getCurrencySign() {
    const currency = document.getElementById('currency').value;
    const data = currencyData[currency];
    return data ? data.sign : currency;
}

// ---- INVOICE TYPE SELECTOR ----
function selectType(btn, type) {
    // Remove active from all buttons
    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
    // Add active to clicked button
    btn.classList.add('active');
    updatePreview();
}

// ---- ADD NEW ITEM ROW ----
let itemCount = 0;

function addItem() {
    itemCount++;
    const list = document.getElementById('itemsList');

    const row = document.createElement('div');
    row.className = 'item-row';
    row.id = 'item-' + itemCount;

    row.innerHTML = `
        <input type="text" 
               placeholder="Item description" 
               oninput="calculate()">
        <input type="number" 
               placeholder="1" 
               value="1" 
               min="0"
               oninput="calculate()">
        <input type="number" 
               placeholder="0.00" 
               value="" 
               min="0"
               oninput="calculate()">
        <span class="item-total" id="total-${itemCount}">0.00</span>
        <button class="btn-del" onclick="deleteItem('item-${itemCount}')">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;

    list.appendChild(row);
    calculate();
}

// ---- DELETE ITEM ROW ----
function deleteItem(id) {
    const row = document.getElementById(id);
    if (row) {
        row.remove();
        calculate();
    }
}

// ---- MAIN CALCULATOR ----
function calculate() {
    const rows = document.querySelectorAll('.item-row');
    let subtotal = 0;

    // Loop through every item row
    rows.forEach((row, index) => {
        const inputs = row.querySelectorAll('input');
        const qty   = parseFloat(inputs[1].value) || 0;
        const price = parseFloat(inputs[2].value) || 0;
        const rowTotal = qty * price;

        subtotal += rowTotal;

        // Update each row total display
        const totalSpan = row.querySelector('.item-total');
        if (totalSpan) {
            totalSpan.textContent = rowTotal.toFixed(2);
        }
    });

    // Get VAT and discount rates
    const vatRate      = parseFloat(document.getElementById('vatRate').value) || 0;
    const discountRate = parseFloat(document.getElementById('discountRate').value) || 0;
    const currency     = document.getElementById('currency').value;

    // Calculate discount
    const discountAmount = (subtotal * discountRate) / 100;
    const afterDiscount  = subtotal - discountAmount;

    // Calculate VAT on discounted amount
    const vatAmount = (afterDiscount * vatRate) / 100;

    // Final total
    const grandTotal = afterDiscount + vatAmount;

    // Update preview
    document.getElementById('previewSubtotal').textContent = 
        getCurrencySign() + ' ' + subtotal.toFixed(2);
    document.getElementById('previewDiscount').textContent = 
        '- ' + getCurrencySign() + ' ' + discountAmount.toFixed(2);
    document.getElementById('previewVat').textContent = 
        getCurrencySign() + ' ' + vatAmount.toFixed(2);
    document.getElementById('previewTotal').textContent = 
        getCurrencySign() + ' ' + grandTotal.toFixed(2);
    document.getElementById('vatLabel').textContent = 
        'VAT (' + vatRate + '%)';

    // Also update preview items table
    updatePreviewItems();
}

// ---- UPDATE PREVIEW ITEMS TABLE ----
function updatePreviewItems() {
    const rows    = document.querySelectorAll('.item-row');
    const tbody   = document.getElementById('previewItems');
    const currency = document.getElementById('currency').value;
    tbody.innerHTML = '';

    rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const desc  = inputs[0].value || '—';
        const qty   = inputs[1].value || '0';
        const price = parseFloat(inputs[2].value) || 0;
        const total = (parseFloat(qty) * price).toFixed(2);

        const tr = document.createElement('tr');
        tr.innerHTML = `
    <td>${desc}</td>
    <td>${qty}</td>
    <td>${getCurrencySign()} ${price.toFixed(2)}</td>
    <td>${getCurrencySign()} ${total}</td>
`;
        tbody.appendChild(tr);
    });
}

// ---- UPDATE TEXT PREVIEW ----
function updatePreview() {
    const get = id => {
        const el = document.getElementById(id);
        return el ? el.value : '';
    };

    // Business name
    const bName = get('businessName');
    document.getElementById('previewBusinessName').textContent = 
        bName || 'Your Business Name';

    // Business info
    const phone   = get('businessPhone');
    const email   = get('businessEmail');
    const address = get('businessAddress');
    const info    = [phone, email, address].filter(x => x).join(' • ');
    document.getElementById('previewBusinessInfo').textContent = 
        info || 'Phone • Email • Address';

    // Client
    document.getElementById('previewClientName').textContent = 
        get('clientName') || 'Client Name';
    document.getElementById('previewClientPhone').textContent = 
        get('clientPhone');

    // Date
    const dateVal = get('invoiceDate');
    if (dateVal) {
        const d = new Date(dateVal);
        document.getElementById('previewDate').textContent = 
            'Date: ' + d.toLocaleDateString('en-GB', 
                { day:'2-digit', month:'short', year:'numeric' });
    }

    // Notes
    document.getElementById('previewNotes').textContent = 
        get('invoiceNotes') || 'Thank you for your business!';

    calculate();
}

// ---- LOGO UPLOAD ----
function uploadLogo(input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const logo = document.getElementById('previewLogo');
            logo.src = e.target.result;
            logo.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

// ---- PRINT ----
function printInvoice() {
    window.print();
}

// ---- WHATSAPP SHARE ----
function shareWhatsApp() {
    const business = document.getElementById('businessName').value || 'Business';
    const client   = document.getElementById('clientName').value || 'Client';
    const total    = document.getElementById('previewTotal').textContent;
    const date     = document.getElementById('invoiceDate').value;

    const message = 
        `Invoice from ${business}\n` +
        `To: ${client}\n` +
        `Date: ${date}\n` +
        `Total: ${total}\n\n` +
        `Created free at InvoiceFree.app`;

    const url = 'https://wa.me/?text=' + encodeURIComponent(message);
    window.open(url, '_blank');
}

// ---- PDF DOWNLOAD (coming Day 8) ----
function downloadPDF() {
    alert('PDF download coming soon! Use Print for now.');
}