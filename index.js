document.addEventListener('DOMContentLoaded', function () {
    // DOM Elements
    const canvas = document.getElementById('memeCanvas');
    const ctx = canvas.getContext('2d');
    const topTextInput = document.getElementById('topText');
    const bottomTextInput = document.getElementById('bottomText');
    const middleTextInput = document.getElementById('middleText');
    const textColorInput = document.getElementById('textColor');
    const textStrokeInput = document.getElementById('textStroke');
    const textSizeInput = document.getElementById('textSize');
    const textSizeValue = document.getElementById('textSizeValue');
    const strokeWidthInput = document.getElementById('strokeWidth');
    const strokeWidthValue = document.getElementById('strokeWidthValue');
    const fontFamilyInput = document.getElementById('fontFamily');
    const textAlignInput = document.getElementById('textAlign');
    const textBoldInput = document.getElementById('textBold');
    const textItalicInput = document.getElementById('textItalic');
    const textUppercaseInput = document.getElementById('textUppercase');
    const textShadowInput = document.getElementById('textShadow');
    const topTextYInput = document.getElementById('topTextY');
    const topTextYValue = document.getElementById('topTextYValue');
    const bottomTextYInput = document.getElementById('bottomTextY');
    const bottomTextYValue = document.getElementById('bottomTextYValue');
    const middleTextYInput = document.getElementById('middleTextY');
    const middleTextYValue = document.getElementById('middleTextYValue');

    // Image editing controls
    const brightnessInput = document.getElementById('brightness');
    const brightnessValue = document.getElementById('brightnessValue');
    const contrastInput = document.getElementById('contrast');
    const contrastValue = document.getElementById('contrastValue');
    const saturationInput = document.getElementById('saturation');
    const saturationValue = document.getElementById('saturationValue');
    const blurInput = document.getElementById('blur');
    const blurValue = document.getElementById('blurValue');
    const rotationInput = document.getElementById('rotation');
    const rotationValue = document.getElementById('rotationValue');
    const flipHorizontalInput = document.getElementById('flipHorizontal');
    const flipVerticalInput = document.getElementById('flipVertical');
    const filterPresets = document.querySelectorAll('.filter-preset');
    const resetImageBtn = document.getElementById('resetImageBtn');

    const memeTemplateSelect = document.getElementById('memeTemplate');
    const imageUpload = document.getElementById('imageUpload');
    const uploadBtn = document.getElementById('uploadBtn');
    const generateBtn = document.getElementById('generateBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const shareBtn = document.getElementById('shareBtn');
    const resetBtn = document.getElementById('resetBtn');
    const templateElements = document.querySelectorAll('.template');
    const canvasContainer = document.getElementById('canvasContainer');
    const uploadPlaceholder = document.getElementById('uploadPlaceholder');
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    const autoUpdateCheckbox = document.getElementById('autoUpdate');

    // Meme template URLs
    // Meme template data
    const memeTemplateList = [
        { id: 'disgustedkid', url: 'image-1.jpg', alt: 'Disgusted Kid Template' },
        { id: 'smilingmischievouskid', url: 'image-2.jpg', alt: 'Smiling Mischievous Kid Template' },
        { id: 'drakehotlinebling', url: 'image-3.png', alt: 'Drake Hotline Bling Template' },
        { id: 'distortedface', url: 'image-4.jpg', alt: 'Distorted Face Template' },
        { id: 'disastergirl', url: 'image-5.jpg', alt: 'Disaster Girl Template' },
        { id: 'gtaMrBean', url: 'image-6.jpg', alt: 'GTA Mr Bean Template' },
        { id: 'fashionmonkey', url: 'image-7.jpg', alt: 'Fashion Monkey Template' },
        { id: 'disappointedman', url: 'image-8.jpg', alt: 'Disappointed Man Template' },
        { id: 'smilingmonkey', url: 'image-9.jpg', alt: 'Smiling Monkey Template' },
        { id: 'buffdogevscheems', url: 'image-10.jpg', alt: 'Buff Doge vs Cheems Template' },
        { id: 'happyshiba', url: 'image-11.jpg', alt: 'Happy Shiba Template' },
        { id: 'smirkingmuscleguy', url: 'image-12.jpg', alt: 'Smirking Muscle Guy Template' },
        { id: 'coolcatwithsunglasses', url: 'image-13.jpg', alt: 'Cool Cat With Sunglasses Template' },
        { id: 'shreksmirk', url: 'image-14.jpg', alt: 'Shrek Smirk Template' },
        { id: 'shockedcutebaby', url: 'image-15.jpg', alt: 'Shocked Cute Baby Template' },
        { id: 'cryingangrybaby', url: 'image-16.jpg', alt: 'Crying Angry Baby Template' }
    ];

    // Generate memeTemplates object for backward compatibility
    const memeTemplates = memeTemplateList.reduce((acc, template) => {
        acc[template.id] = template.url;
        return acc;
    }, {});

    // Populate meme template select options dynamically
    memeTemplateList.forEach(template => {
        const option = document.createElement('option');
        option.value = template.id;
        option.textContent = template.alt.replace(' Template', '');
        memeTemplateSelect.appendChild(option);
    });

    // Render meme templates dynamically
    const memeTemplatesContainer = document.querySelector('.meme-templates');
    if (memeTemplatesContainer) {
        memeTemplatesContainer.innerHTML = memeTemplateList.map(template => `
            <div class="template ${template.id === 'disgustedkid' ? 'active' : ''}" data-template="${template.id}">
                <img src="${template.url}" alt="${template.alt}">
            </div>
        `).join('');
    }

    // Current meme state
    let currentMeme = {
        image: null,
        originalImage: null,
        template: 'disgustedkid',
        topText: '',
        bottomText: '',
        middleText: '',
        textColor: '#ffffff',
        textStroke: '#000000',
        textSize: 40,
        strokeWidth: 3,
        fontFamily: 'Impact',
        textAlign: 'center',
        isBold: false,
        isItalic: false,
        isUppercase: false,
        hasShadow: false,
        topTextY: 10,
        bottomTextY: 85,
        middleTextY: 50,
        // Image editing properties
        brightness: 100,
        contrast: 100,
        saturation: 100,
        blur: 0,
        rotation: 0,
        flipHorizontal: false,
        flipVertical: false,
        filter: 'normal'
    };

    // Debounce function to prevent too many updates
    let debounceTimer;
    function debounceUpdate() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(generateMeme, 300);
    }

    // Event Listeners
    generateBtn.addEventListener('click', generateMeme);
    downloadBtn.addEventListener('click', downloadMeme);
    shareBtn.addEventListener('click', shareMeme);
    resetBtn.addEventListener('click', resetMeme);
    resetImageBtn.addEventListener('click', resetImageEdits);
    uploadBtn.addEventListener('click', () => imageUpload.click());

    // Text content listeners
    topTextInput.addEventListener('input', function () {
        currentMeme.topText = this.value;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    bottomTextInput.addEventListener('input', function () {
        currentMeme.bottomText = this.value;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    middleTextInput.addEventListener('input', function () {
        currentMeme.middleText = this.value;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    // Text styling listeners
    textColorInput.addEventListener('input', function () {
        currentMeme.textColor = this.value;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    textStrokeInput.addEventListener('input', function () {
        currentMeme.textStroke = this.value;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    textSizeInput.addEventListener('input', function () {
        currentMeme.textSize = parseInt(this.value);
        textSizeValue.textContent = this.value + 'px';
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    strokeWidthInput.addEventListener('input', function () {
        currentMeme.strokeWidth = parseInt(this.value);
        strokeWidthValue.textContent = this.value + 'px';
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    fontFamilyInput.addEventListener('change', function () {
        currentMeme.fontFamily = this.value;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    textAlignInput.addEventListener('change', function () {
        currentMeme.textAlign = this.value;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    textBoldInput.addEventListener('change', function () {
        currentMeme.isBold = this.checked;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    textItalicInput.addEventListener('change', function () {
        currentMeme.isItalic = this.checked;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    textUppercaseInput.addEventListener('change', function () {
        currentMeme.isUppercase = this.checked;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    textShadowInput.addEventListener('change', function () {
        currentMeme.hasShadow = this.checked;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    // Text position listeners
    topTextYInput.addEventListener('input', function () {
        currentMeme.topTextY = parseInt(this.value);
        topTextYValue.textContent = this.value + '%';
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    bottomTextYInput.addEventListener('input', function () {
        currentMeme.bottomTextY = parseInt(this.value);
        bottomTextYValue.textContent = this.value + '%';
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    middleTextYInput.addEventListener('input', function () {
        currentMeme.middleTextY = parseInt(this.value);
        middleTextYValue.textContent = this.value + '%';
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    // Image editing listeners
    brightnessInput.addEventListener('input', function () {
        currentMeme.brightness = parseInt(this.value);
        brightnessValue.textContent = this.value + '%';
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    contrastInput.addEventListener('input', function () {
        currentMeme.contrast = parseInt(this.value);
        contrastValue.textContent = this.value + '%';
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    saturationInput.addEventListener('input', function () {
        currentMeme.saturation = parseInt(this.value);
        saturationValue.textContent = this.value + '%';
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    blurInput.addEventListener('input', function () {
        currentMeme.blur = parseFloat(this.value);
        blurValue.textContent = this.value + 'px';
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    rotationInput.addEventListener('input', function () {
        currentMeme.rotation = parseInt(this.value);
        rotationValue.textContent = this.value + '°';
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    flipHorizontalInput.addEventListener('change', function () {
        currentMeme.flipHorizontal = this.checked;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    flipVerticalInput.addEventListener('change', function () {
        currentMeme.flipVertical = this.checked;
        if (autoUpdateCheckbox.checked) debounceUpdate();
    });

    // Filter preset listeners
    filterPresets.forEach(preset => {
        preset.addEventListener('click', function () {
            const filter = this.getAttribute('data-filter');
            currentMeme.filter = filter;

            // Update active preset
            filterPresets.forEach(p => p.classList.remove('active'));
            this.classList.add('active');

            if (autoUpdateCheckbox.checked) debounceUpdate();
        });
    });

    // Tab functionality
    tabButtons.forEach(button => {
        button.addEventListener('click', function () {
            const tabId = this.getAttribute('data-tab');

            // Update active tab button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Show active tab content
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
        });
    });

    memeTemplateSelect.addEventListener('change', function () {
        currentMeme.template = this.value;
        currentMeme.image = null;
        loadMemeTemplate(this.value);

        // Update active template in quick templates
        const templates = document.querySelectorAll('.template');
        templates.forEach(template => {
            if (template.dataset.template === this.value) {
                template.classList.add('active');
            } else {
                template.classList.remove('active');
            }
        });
    });

    // Image upload handling
    imageUpload.addEventListener('change', function (e) {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();

            reader.onload = function (event) {
                const img = new Image();
                img.onload = function () {
                    currentMeme.image = img;
                    currentMeme.originalImage = img;
                    currentMeme.template = null;
                    updateCanvasWithImage(img);
                    uploadPlaceholder.style.display = 'none';
                    canvas.style.display = 'block';
                };
                img.src = event.target.result;
            };

            reader.readAsDataURL(e.target.files[0]);
        }
    });

    // Quick template selection
    // Quick template selection with event delegation
    if (memeTemplatesContainer) {
        memeTemplatesContainer.addEventListener('click', function (e) {
            const template = e.target.closest('.template');
            if (!template) return;

            const templateName = template.dataset.template;
            currentMeme.template = templateName;
            currentMeme.image = null;
            memeTemplateSelect.value = templateName;
            loadMemeTemplate(templateName);

            // Update active template
            const templates = document.querySelectorAll('.template');
            templates.forEach(t => t.classList.remove('active'));
            template.classList.add('active');
        });
    }

    // Drag and drop functionality
    canvasContainer.addEventListener('dragover', function (e) {
        e.preventDefault();
        canvasContainer.classList.add('drag-over');
    });

    canvasContainer.addEventListener('dragleave', function () {
        canvasContainer.classList.remove('drag-over');
    });

    canvasContainer.addEventListener('drop', function (e) {
        e.preventDefault();
        canvasContainer.classList.remove('drag-over');

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];

            if (file.type.match('image.*')) {
                const reader = new FileReader();

                reader.onload = function (event) {
                    const img = new Image();
                    img.onload = function () {
                        currentMeme.image = img;
                        currentMeme.originalImage = img;
                        currentMeme.template = null;
                        updateCanvasWithImage(img);
                        uploadPlaceholder.style.display = 'none';
                        canvas.style.display = 'block';
                    };
                    img.src = event.target.result;
                };

                reader.readAsDataURL(file);
            }
        }
    });

    // Functions
    function loadMemeTemplate(templateName) {
        const img = new Image();
        // img.crossOrigin = 'anonymous'; // Removed for local file compatibility
        img.onload = function () {
            currentMeme.originalImage = img;
            updateCanvasWithImage(img);
            uploadPlaceholder.style.display = 'none';
            canvas.style.display = 'block';
        };
        img.src = memeTemplates[templateName];
    }

    function updateCanvasWithImage(img) {
        // Calculate dimensions to maintain aspect ratio
        const maxWidth = 500;
        const maxHeight = 500;

        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
            height = (maxWidth / width) * height;
            width = maxWidth;
        }

        if (height > maxHeight) {
            width = (maxHeight / height) * width;
            height = maxHeight;
        }

        // Set canvas dimensions
        canvas.width = width;
        canvas.height = height;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Apply transformations
        ctx.save();

        // Translate to center for rotation
        ctx.translate(canvas.width / 2, canvas.height / 2);

        // Apply rotation
        ctx.rotate(currentMeme.rotation * Math.PI / 180);

        // Apply flip
        let scaleX = currentMeme.flipHorizontal ? -1 : 1;
        let scaleY = currentMeme.flipVertical ? -1 : 1;
        ctx.scale(scaleX, scaleY);

        // Translate back after rotation and flip
        ctx.translate(-canvas.width / 2, -canvas.height / 2);

        // Apply filters
        let filterString = '';
        filterString += `brightness(${currentMeme.brightness}%) `;
        filterString += `contrast(${currentMeme.contrast}%) `;
        filterString += `saturate(${currentMeme.saturation}%) `;
        filterString += `blur(${currentMeme.blur}px)`;

        // Apply additional filter presets
        switch (currentMeme.filter) {
            case 'grayscale':
                filterString += ' grayscale(100%)';
                break;
            case 'sepia':
                filterString += ' sepia(100%)';
                break;
            case 'invert':
                filterString += ' invert(100%)';
                break;
            case 'vintage':
                filterString += ' sepia(70%) brightness(110%) contrast(110%)';
                break;
            case 'cool':
                filterString += ' hue-rotate(180deg) saturate(150%)';
                break;
        }

        ctx.filter = filterString;

        // Draw the image on canvas
        ctx.drawImage(img, 0, 0, width, height);

        // Restore context to remove transformations for text
        ctx.restore();

        // Add text if exists
        if (currentMeme.topText || currentMeme.bottomText || currentMeme.middleText) {
            addTextToCanvas();
        }
    }

    function generateMeme() {
        if (currentMeme.image) {
            updateCanvasWithImage(currentMeme.image);
        } else if (currentMeme.template) {
            loadMemeTemplate(currentMeme.template);
        } else {
            // If no image or template, show placeholder
            uploadPlaceholder.style.display = 'block';
            canvas.style.display = 'none';
        }
    }

    function addTextToCanvas() {
        // Build font string
        let fontString = '';
        if (currentMeme.isBold) fontString += 'bold ';
        if (currentMeme.isItalic) fontString += 'italic ';
        fontString += `${currentMeme.textSize}px ${currentMeme.fontFamily}`;

        ctx.font = fontString;
        ctx.fillStyle = currentMeme.textColor;
        ctx.textAlign = currentMeme.textAlign;
        ctx.textBaseline = 'middle';

        // Add stroke for better visibility
        ctx.strokeStyle = currentMeme.textStroke;
        ctx.lineWidth = currentMeme.strokeWidth;

        // Set text shadow if enabled
        if (currentMeme.hasShadow) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
            ctx.shadowBlur = 5;
            ctx.shadowOffsetX = 2;
            ctx.shadowOffsetY = 2;
        } else {
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        }

        // Helper function to draw text
        const drawText = (text, yPercent) => {
            if (!text) return;

            // Apply uppercase transformation if enabled
            const displayText = currentMeme.isUppercase ? text.toUpperCase() : text;

            // Calculate position
            let x;
            if (currentMeme.textAlign === 'left') {
                x = 20;
            } else if (currentMeme.textAlign === 'right') {
                x = canvas.width - 20;
            } else {
                x = canvas.width / 2;
            }

            const y = (yPercent / 100) * canvas.height;

            // Draw stroke then fill
            ctx.strokeText(displayText, x, y);
            ctx.fillText(displayText, x, y);
        };

        // Draw all text elements
        drawText(currentMeme.topText, currentMeme.topTextY);
        drawText(currentMeme.middleText, currentMeme.middleTextY);
        drawText(currentMeme.bottomText, currentMeme.bottomTextY);
    }

    function downloadMeme() {
        if (!canvas.width) {
            alert('Please create a meme first!');
            return;
        }

        const link = document.createElement('a');
        link.download = `meme-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }

    function shareMeme() {
        if (!canvas.width) {
            alert('Please create a meme first!');
            return;
        }

        if (navigator.share) {
            canvas.toBlob(function (blob) {
                const file = new File([blob], 'meme.png', { type: 'image/png' });
                navigator.share({
                    title: 'Check out this meme I made!',
                    text: 'I created this meme using the Advanced Meme Generator',
                    files: [file]
                })
                    .then(() => console.log('Share was successful.'))
                    .catch((error) => console.log('Sharing failed', error));
            });
        } else {
            alert('Sharing is not supported in your browser. You can download the meme and share it manually.');
        }
    }

    function resetImageEdits() {
        currentMeme.brightness = 100;
        currentMeme.contrast = 100;
        currentMeme.saturation = 100;
        currentMeme.blur = 0;
        currentMeme.rotation = 0;
        currentMeme.flipHorizontal = false;
        currentMeme.flipVertical = false;
        currentMeme.filter = 'normal';

        // Reset image editing controls
        brightnessInput.value = '100';
        brightnessValue.textContent = '100%';
        contrastInput.value = '100';
        contrastValue.textContent = '100%';
        saturationInput.value = '100';
        saturationValue.textContent = '100%';
        blurInput.value = '0';
        blurValue.textContent = '0px';
        rotationInput.value = '0';
        rotationValue.textContent = '0°';
        flipHorizontalInput.checked = false;
        flipVerticalInput.checked = false;

        // Reset filter presets
        filterPresets.forEach(preset => {
            preset.classList.remove('active');
            if (preset.getAttribute('data-filter') === 'normal') {
                preset.classList.add('active');
            }
        });

        generateMeme();
    }

    function resetMeme() {
        currentMeme = {
            image: null,
            originalImage: null,
            template: 'disgustedkid',
            topText: '',
            bottomText: '',
            middleText: '',
            textColor: '#ffffff',
            textStroke: '#000000',
            textSize: 40,
            strokeWidth: 3,
            fontFamily: 'Impact',
            textAlign: 'center',
            isBold: false,
            isItalic: false,
            isUppercase: false,
            hasShadow: false,
            topTextY: 10,
            bottomTextY: 85,
            middleTextY: 50,
            brightness: 100,
            contrast: 100,
            saturation: 100,
            blur: 0,
            rotation: 0,
            flipHorizontal: false,
            flipVertical: false,
            filter: 'normal'
        };

        // Reset all inputs
        topTextInput.value = '';
        bottomTextInput.value = '';
        middleTextInput.value = '';
        textColorInput.value = '#ffffff';
        textStrokeInput.value = '#000000';
        textSizeInput.value = '40';
        textSizeValue.textContent = '40px';
        strokeWidthInput.value = '3';
        strokeWidthValue.textContent = '3px';
        fontFamilyInput.value = 'Impact';
        textAlignInput.value = 'center';
        textBoldInput.checked = false;
        textItalicInput.checked = false;
        textUppercaseInput.checked = false;
        textShadowInput.checked = false;
        topTextYInput.value = '10';
        topTextYValue.textContent = '10%';
        bottomTextYInput.value = '85';
        bottomTextYValue.textContent = '85%';
        middleTextYInput.value = '50';
        middleTextYValue.textContent = '50%';
        memeTemplateSelect.value = 'disgustedkid';

        // Reset image editing controls
        brightnessInput.value = '100';
        brightnessValue.textContent = '100%';
        contrastInput.value = '100';
        contrastValue.textContent = '100%';
        saturationInput.value = '100';
        saturationValue.textContent = '100%';
        blurInput.value = '0';
        blurValue.textContent = '0px';
        rotationInput.value = '0';
        rotationValue.textContent = '0°';
        flipHorizontalInput.checked = false;
        flipVerticalInput.checked = false;

        // Reset filter presets
        filterPresets.forEach(preset => {
            preset.classList.remove('active');
            if (preset.getAttribute('data-filter') === 'normal') {
                preset.classList.add('active');
            }
        });

        const templates = document.querySelectorAll('.template');
        templates.forEach(template => {
            if (template.dataset.template === 'disgustedkid') {
                template.classList.add('active');
            } else {
                template.classList.remove('active');
            }
        });

        generateMeme();
    }

    // Initialize with a template
    loadMemeTemplate(currentMeme.template);
});