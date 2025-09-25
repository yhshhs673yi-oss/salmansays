document.getElementById('openModal1').addEventListener('click', function() {
    loadModalContent('../modal1.html', 'ajaxModal1');
});

document.getElementById('openModal2').addEventListener('click', function() {
    loadModalContent('../modal2.html', 'ajaxModal2');
});

document.querySelectorAll('.close').forEach(function(element) {
    element.addEventListener('click', function() {
        document.getElementById(this.getAttribute('data-modal')).style.display = 'none';
    });
});

window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
});

function loadModalContent(url, modalId) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.onload = function() {
        if (xhr.status === 200) {
            document.querySelector('#' + modalId + ' .modal-body').innerHTML = xhr.responseText;
            document.getElementById(modalId).style.display = 'block';
        } else {
            console.error('Failed to load content. Status:', xhr.status);
            alert('Failed to load content.');
        }
    };
    xhr.onerror = function() {
        console.error('Request error.');
        alert('Failed to load content.');
    };
    xhr.send();
}
