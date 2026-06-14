const currencyData = {
    AED: { symbol: 'AED', sign: 'د.إ', tax: 5,  name: 'UAE Dirham' },
    USD: { symbol: 'USD', sign: '$',   tax: 0,  name: 'US Dollar' },
    SAR: { symbol: 'SAR', sign: '﷼',  tax: 15, name: 'Saudi Riyal' },
    PKR: { symbol: 'PKR', sign: '₨',  tax: 18, name: 'Pakistani Rupee' },
    INR: { symbol: 'INR', sign: '₹',  tax: 18, name: 'Indian Rupee' },
    EUR: { symbol: 'EUR', sign: '€',  tax: 20, name: 'Euro' },
    GBP: { symbol: 'GBP', sign: '£',  tax: 20, name: 'British Pound' },
    BDT: { symbol: 'BDT', sign: '৳',  tax: 15, name: 'Bangladeshi Taka' },
    EGP: { symbol: 'EGP', sign: 'E£', tax: 14, name: 'Egyptian Pound' },
    TRY: { symbol: 'TRY', sign: '₺',  tax: 20, name: 'Turkish Lira' },
    QAR: { symbol: 'QAR', sign: 'ر.ق',tax: 0,  name: 'Qatari Riyal' },
    KWD: { symbol: 'KWD', sign: 'د.ك',tax: 0,  name: 'Kuwaiti Dinar' },
    OMR: { symbol: 'OMR', sign: 'ر.ع',tax: 5,  name: 'Omani Rial' },
    BHD: { symbol: 'BHD', sign: 'BD', tax: 10, name: 'Bahraini Dinar' },
    MYR: { symbol: 'MYR', sign: 'RM', tax: 8,  name: 'Malaysian Ringgit' },
    IDR: { symbol: 'IDR', sign: 'Rp', tax: 11, name: 'Indonesian Rupiah' },
};

window.onload = function() {
    const today = new Date().toISOString().split('T')[0];
    const invoicePage = document.getElementById('invoiceDate');
    if (invoicePage) {
        invoicePage.value = today;
        addItem();
        updatePreview();
    }
    const overlay = document.getElementById('popupOverlay');
    if (overlay) {
        const seen = localStorage.getItem('seenIntro');
        if (!seen) overlay.classList.remove('hidden');
    }
};

function selectType(btn, type) {
    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    updatePreview();
}

let itemCount = 0;

function addItem() {
    itemCount++;
    const list = document.getElementById('itemsList');
    const row = document.createElement('div');
    row.className = 'item-row';
    row.id = 'item-' + itemCount;
    row.innerHTML = `
        <input type="text" placeholder="Item description" oninput="calculate()">
        <input type="number" value="1" min="0" oninput="calculate()">
        <input type="number" placeholder="0.00" min="0" oninput="calculate()">
        <span class="item-total" id="total-${itemCount}">0.00</span>
        <button class="btn-del" onclick="deleteItem('item-${itemCount}')">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;
    list.appendChild(row);
    calculate();
}

function deleteItem(id) {
    const row = document.getElementById(id);
    if (row) { row.remove(); calculate(); }
}

function calculate() {
    const rows = document.querySelectorAll('.item-row');
    let subtotal = 0;
    rows.forEach((row) => {
        const inputs = row.querySelectorAll('input');
        const qty    = parseFloat(inputs[1].value) || 0;
        const price  = parseFloat(inputs[2].value) || 0;
        const total  = qty * price;
        subtotal    += total;
        const span   = row.querySelector('.item-total');
        if (span) span.textContent = total.toFixed(2);
    });

    const vatRate      = parseFloat(document.getElementById('vatRate').value) || 0;
    const discountRate = parseFloat(document.getElementById('discountRate').value) || 0;
    const discount     = (subtotal * discountRate) / 100;
    const afterDisc    = subtotal - discount;
    const vat          = (afterDisc * vatRate) / 100;
    const grand        = afterDisc + vat;
    const sign         = getCurrencySign();

    document.getElementById('previewSubtotal').textContent = sign + ' ' + subtotal.toFixed(2);
    document.getElementById('previewDiscount').textContent = '- ' + sign + ' ' + discount.toFixed(2);
    document.getElementById('previewVat').textContent      = sign + ' ' + vat.toFixed(2);
    document.getElementById('previewTotal').textContent    = sign + ' ' + grand.toFixed(2);
    document.getElementById('vatLabel').textContent        = 'VAT (' + vatRate + '%)';

    updatePreviewItems();
}

function updatePreviewItems() {
    const rows  = document.querySelectorAll('.item-row');
    const tbody = document.getElementById('previewItems');
    const sign  = getCurrencySign();
    tbody.innerHTML = '';
    rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const desc   = inputs[0].value || '—';
        const qty    = inputs[1].value || '0';
        const price  = parseFloat(inputs[2].value) || 0;
        const total  = (parseFloat(qty) * price).toFixed(2);
        const tr     = document.createElement('tr');
        tr.innerHTML = `
            <td>${desc}</td>
            <td>${qty}</td>
            <td>${sign} ${price.toFixed(2)}</td>
            <td>${sign} ${total}</td>
        `;
        tbody.appendChild(tr);
    });
}

function updatePreview() {
    const get = id => { const el = document.getElementById(id); return el ? el.value : ''; };

    document.getElementById('previewBusinessName').textContent =
        get('businessName') || 'Your Business Name';

    const info = [get('businessPhone'), get('businessEmail'), get('businessAddress')]
        .filter(x => x).join(' • ');
    document.getElementById('previewBusinessInfo').textContent = info || 'Phone • Email • Address';

    document.getElementById('previewClientName').textContent  = get('clientName') || 'Client Name';
    document.getElementById('previewClientPhone').textContent = get('clientPhone');

    const dateVal = get('invoiceDate');
    if (dateVal) {
        const d = new Date(dateVal);
        document.getElementById('previewDate').textContent =
            'Date: ' + d.toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
    }

    document.getElementById('previewNotes').textContent =
        get('invoiceNotes') || 'Thank you for your business!';

    calculate();
}

function getCurrencySign() {
    const el = document.getElementById('currency');
    if (!el) return '';
    const data = currencyData[el.value];
    return data ? data.sign : el.value;
}

function onCurrencyChange() {
    const val  = document.getElementById('currency').value;
    const data = currencyData[val];
    if (data) {
        document.getElementById('vatRate').value = data.tax;
        const hint = document.getElementById('currencyHint');
        if (hint) hint.textContent = data.sign + ' — ' + data.name;
    }
    calculate();
}

function setCountryCode() {
    const code    = document.getElementById('countryCode').value;
    const display = document.getElementById('codeDisplay');
    if (display) display.textContent = '+' + code;
}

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

function printInvoice() {
    window.print();
}

function downloadPDF() {
    const btn = document.querySelector('[onclick="downloadPDF()"]');
    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Opening...';
        btn.disabled = true;
    }
    setTimeout(function() {
        window.print();
        if (btn) {
            btn.innerHTML = '<i class="fa-solid fa-file-pdf"></i> Download PDF';
            btn.disabled = false;
        }
    }, 300);
}

function shareWhatsApp() {
    const business = document.getElementById('businessName').value || 'Business';
    const client   = document.getElementById('clientName').value || 'Client';
    const total    = document.getElementById('previewTotal').textContent;
    const date     = document.getElementById('invoiceDate').value;
    const codeEl   = document.getElementById('countryCode');
    const numEl    = document.getElementById('whatsappNumber');
    const code     = codeEl ? codeEl.value : '';
    const number   = numEl  ? numEl.value.replace(/\s+/g, '') : '';

    const message =
        `🧾 *Invoice from ${business}*\n` +
        `👤 To: ${client}\n` +
        `📅 Date: ${date}\n` +
        `💰 Total: ${total}\n\n` +
        `✅ Created free at InvoiceFree.app`;

    const url = number
        ? 'https://wa.me/' + code + number + '?text=' + encodeURIComponent(message)
        : 'https://wa.me/?text=' + encodeURIComponent(message);

    window.open(url, '_blank');
}

let currentSlide = 1;
const totalSlides = 4;

function nextSlide() {
    const cur    = document.getElementById('slide' + currentSlide);
    const curDot = document.getElementById('dot'   + currentSlide);
    if (cur)    cur.classList.remove('active');
    if (curDot) curDot.classList.remove('active');

    currentSlide++;

    const nxt    = document.getElementById('slide' + currentSlide);
    const nxtDot = document.getElementById('dot'   + currentSlide);
    if (nxt)    nxt.classList.add('active');
    if (nxtDot) nxtDot.classList.add('active');

    if (currentSlide === totalSlides) {
        const btn = document.getElementById('popupNextBtn');
        if (btn) {
            btn.innerHTML = 'Get Started <i class="fa-solid fa-rocket"></i>';
            btn.onclick = function() {
                closePopup();
                window.location.href = 'invoice.html';
            };
        }
    }
}

function closePopup() {
    const overlay = document.getElementById('popupOverlay');
    if (overlay) overlay.classList.add('hidden');
    localStorage.setItem('seenIntro', 'true');
}