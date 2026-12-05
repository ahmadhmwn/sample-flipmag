/* Flipbook helpers - versi yang sudah diperbaiki */

// ---------- Konfigurasi (sesuaikan dengan buku Anda) ----------
var BOOK = {
	totalPages: 30,          // harus sama dengan "pages" di flipbook.turn({...})
	firstContentPage: 3,     // halaman 1-2 = sampul depan + dalam sampul
	lastContentPage: 28,     // halaman 29-30 = dalam sampul belakang + sampul belakang
	imageDir: 'files/pages/',
	imageExt: '.png',
	imageOffset: 2,          // halaman 3 -> 1.png, halaman 4 -> 2.png, dst.
	fit: 'cover'             // 'cover' = penuh (bisa terpotong), 'contain' = utuh (bisa ada tepi kosong)
};

function loadPage(page) {

	var container = $('.sample-docs .p' + page);
	var img = $('<img />');

	img.on('load', function() {
		// Ukuran memakai persen, bukan piksel, agar ikut berubah saat turn('size') / zoom / fit
		img.css({
			display: 'block',
			width: '100%',
			height: '100%',
			objectFit: BOOK.fit
		});
		img.appendTo(container);
		container.find('.loader').remove();
	});

	img.on('error', function() {
		// File tidak ditemukan: hentikan loader agar tidak berputar terus
		container.find('.loader').remove();
		container.addClass('page-missing');
	});

	img.attr('src', BOOK.imageDir + (page - BOOK.imageOffset) + BOOK.imageExt);
}

function addPage(page, book) {

	var isCover = (page >= BOOK.totalPages - 1);   // halaman 29 & 30 bersampul keras
	var element = $('<div />', {'class': isCover ? 'hard' : ''});

	if (book.turn('addPage', element, page)) {

		if (page >= BOOK.firstContentPage && page <= BOOK.lastContentPage) {
			element.html('<div class="gradient"></div><div class="loader"></div>');
			loadPage(page);
		}
	}
}

// Tab dari dokumentasi asli dihapus; dibiarkan kosong agar pemanggilan di index.html tetap aman
function updateTabs() {}


function numberOfViews(book) {
	return book.turn('pages') / 2 + 1;
}


function getViewNumber(book, page) {
	return parseInt((page || book.turn('page')) / 2 + 1, 10);
}


function moveBar(yes) {
	if (window.Modernizr && Modernizr.csstransforms) {
		$('#slider .ui-slider-handle').css({zIndex: yes ? -1 : 10000});
	}
}

function setPreview(view) {

	var previewWidth = 115,
		previewHeight = 73,
		previewSrc = 'pics/preview.jpg',   // pastikan file sprite ini ada, atau hapus fitur preview
		preview = $(_thumbPreview.children(':first')),
		numPages = (view == 1 || view == $('#slider').slider('option', 'max')) ? 1 : 2,
		width = (numPages == 1) ? previewWidth / 2 : previewWidth;

	_thumbPreview.
		addClass('no-transition').
		css({width: width + 15,
			height: previewHeight + 15,
			top: -previewHeight - 30,
			left: ($($('#slider').children(':first')).width() - width - 15) / 2
		});

	preview.css({
		width: width,
		height: previewHeight
	});

	if (preview.css('background-image') === '' ||
		preview.css('background-image') == 'none') {

		preview.css({backgroundImage: 'url(' + previewSrc + ')'});

		setTimeout(function() {
			_thumbPreview.removeClass('no-transition');
		}, 0);
	}

	preview.css({backgroundPosition:
		'0px -' + ((view - 1) * previewHeight) + 'px'
	});
}
