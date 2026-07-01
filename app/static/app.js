document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const loader = document.getElementById('loader');
    const resultSection = document.getElementById('result-section');
    const outputFilename = document.getElementById('output-filename');
    const previewArea = document.getElementById('preview-area');
    const rawArea = document.getElementById('raw-area');
    const btnCopy = document.getElementById('btn-copy');
    const btnDownload = document.getElementById('btn-download');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    let currentMarkdown = '';
    let currentFilename = '';

    // Drag and Drop handlers
    dropZone.addEventListener('click', () => fileInput.click());

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    ['dragleave', 'dragend'].forEach(type => {
        dropZone.addEventListener(type, () => {
            dropZone.classList.remove('dragover');
        });
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (fileInput.files.length) {
            handleFile(fileInput.files[0]);
        }
    });

    // File Processing and API call
    function handleFile(file) {
        // Reset view
        resultSection.style.display = 'none';
        loader.style.display = 'flex';
        
        const formData = new FormData();
        formData.append('file', file);

        fetch('/api/convert', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.detail || 'Erro na conversão') });
            }
            return response.json();
        })
        .then(data => {
            loader.style.display = 'none';
            resultSection.style.display = 'flex';

            currentMarkdown = data.content;
            
            // Set filenames
            const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
            currentFilename = `${baseName}.md`;
            outputFilename.textContent = currentFilename;

            // Render Markdown
            rawArea.value = currentMarkdown;
            if (window.marked) {
                previewArea.innerHTML = marked.parse(currentMarkdown);
            } else {
                previewArea.innerHTML = `<pre>${escapeHtml(currentMarkdown)}</pre>`;
            }
            
            showToast('Arquivo convertido com sucesso!', 'success');
        })
        .catch(error => {
            loader.style.display = 'none';
            showToast(error.message, 'error');
            console.error('Conversion error:', error);
        });
    }

    // Tab Switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(`tab-${tabId}`).classList.add('active');
        });
    });

    // Copy to Clipboard
    btnCopy.addEventListener('click', () => {
        if (!currentMarkdown) return;
        
        navigator.clipboard.writeText(currentMarkdown)
        .then(() => {
            showToast('Copiado para a área de transferência!', 'success');
        })
        .catch(err => {
            showToast('Erro ao copiar conteúdo.', 'error');
            console.error('Copy error:', err);
        });
    });

    // Download MD File
    btnDownload.addEventListener('click', () => {
        if (!currentMarkdown) return;

        const blob = new Blob([currentMarkdown], { type: 'text/markdown;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', currentFilename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    // Helper functions
    function showToast(message, type = 'success') {
        toastMessage.textContent = message;
        toast.className = 'toast'; // Reset classes
        
        if (type === 'error') {
            toast.classList.add('error');
            toast.querySelector('i').className = 'fa-solid fa-circle-exclamation';
        } else {
            toast.querySelector('i').className = 'fa-solid fa-check-circle';
        }
        
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    function escapeHtml(text) {
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
});
