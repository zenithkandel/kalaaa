// Admin Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize admin dashboard components
    initSidebar();
    initCharts();
    initDataTables();
    initFormValidation();
    initImageUpload();
    initRichTextEditor();
    initDatepickers();
    
    // Add event listeners for delete buttons
    const deleteButtons = document.querySelectorAll('.delete-btn');
    if (deleteButtons.length > 0) {
        deleteButtons.forEach(button => {
            button.addEventListener('click', handleDelete);
        });
    }
});

// Sidebar toggle functionality
function initSidebar() {
    const toggleBtn = document.querySelector('.toggle-sidebar');
    const sidebar = document.querySelector('.sidebar');
    
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('show');
        });
        
        // Close sidebar on outside click (for mobile)
        document.addEventListener('click', function(e) {
            if (window.innerWidth < 992) {
                if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
                    sidebar.classList.remove('show');
                }
            }
        });
    }
}

// Initialize charts if Chart.js is available
function initCharts() {
    if (typeof Chart !== 'undefined') {
        // Sales chart
        const salesChart = document.getElementById('salesChart');
        if (salesChart) {
            new Chart(salesChart, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    datasets: [{
                        label: 'Sales',
                        data: [65, 59, 80, 81, 56, 55, 40, 84, 64, 79, 82, 60],
                        backgroundColor: 'rgba(126, 87, 194, 0.1)',
                        borderColor: '#7e57c2',
                        borderWidth: 2,
                        tension: 0.3,
                        pointBackgroundColor: '#5e35b1'
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
        
        // Artists growth chart
        const artistsChart = document.getElementById('artistsChart');
        if (artistsChart) {
            new Chart(artistsChart, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'New Artists',
                        data: [12, 19, 8, 15, 20, 14],
                        backgroundColor: '#9575cd'
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
        
        // Traffic sources chart
        const trafficChart = document.getElementById('trafficChart');
        if (trafficChart) {
            new Chart(trafficChart, {
                type: 'doughnut',
                data: {
                    labels: ['Organic Search', 'Direct', 'Social Media', 'Referral', 'Other'],
                    datasets: [{
                        data: [35, 25, 20, 15, 5],
                        backgroundColor: ['#7e57c2', '#5e35b1', '#9575cd', '#b39ddb', '#d1c4e9']
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }
    }
}

// Initialize DataTables if available
function initDataTables() {
    if (typeof $.fn.DataTable !== 'undefined') {
        $('.data-table').DataTable({
            responsive: true,
            language: {
                search: "_INPUT_",
                searchPlaceholder: "Search..."
            }
        });
    }
}

// Form validation
function initFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');
    
    if (forms.length > 0) {
        Array.from(forms).forEach(form => {
            form.addEventListener('submit', function(event) {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                
                form.classList.add('was-validated');
            }, false);
        });
    }
}

// Image upload preview
function initImageUpload() {
    const imageInputs = document.querySelectorAll('.image-upload');
    
    if (imageInputs.length > 0) {
        imageInputs.forEach(input => {
            const preview = document.querySelector(input.dataset.preview);
            
            if (preview) {
                input.addEventListener('change', function() {
                    if (this.files && this.files[0]) {
                        const reader = new FileReader();
                        
                        reader.onload = function(e) {
                            preview.src = e.target.result;
                            preview.classList.remove('hidden');
                        }
                        
                        reader.readAsDataURL(this.files[0]);
                    }
                });
            }
        });
    }
}

// Initialize rich text editor if TinyMCE is available
function initRichTextEditor() {
    if (typeof tinymce !== 'undefined') {
        tinymce.init({
            selector: '.rich-text-editor',
            height: 300,
            plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount',
            toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat',
            content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
        });
    }
}

// Initialize datepickers if jQuery UI is available
function initDatepickers() {
    if (typeof $.fn.datepicker !== 'undefined') {
        $('.datepicker').datepicker({
            dateFormat: 'yy-mm-dd',
            changeMonth: true,
            changeYear: true
        });
    }
}

// Handle delete confirmation
function handleDelete(e) {
    e.preventDefault();
    
    const id = this.getAttribute('data-id');
    const type = this.getAttribute('data-type');
    const name = this.getAttribute('data-name');
    
    if (confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
        // Send AJAX request to delete item
        fetch(`/admin/${type}/delete/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            }
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Remove the row from the table
                const row = this.closest('tr');
                if (row) {
                    row.remove();
                }
                
                // Show success message
                showNotification(`"${name}" has been deleted successfully`, 'success');
            } else {
                showNotification(data.message || 'Failed to delete item', 'error');
            }
        })
        .catch(error => {
            showNotification('An error occurred. Please try again.', 'error');
            console.error('Error:', error);
        });
    }
}

// Show notification (same function as main.js)
function showNotification(message, type = 'info') {
    const notificationContainer = document.querySelector('.notification-container');
    
    if (!notificationContainer) {
        // Create container if it doesn't exist
        const container = document.createElement('div');
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Set notification title based on type
    let title = 'Information';
    if (type === 'success') title = 'Success';
    if (type === 'error') title = 'Error';
    if (type === 'warning') title = 'Warning';
    
    // Create notification content
    notification.innerHTML = `
        <div class="notification-title">${title}</div>
        <p class="notification-message">${message}</p>
    `;
    
    // Add to container
    (notificationContainer || document.querySelector('.notification-container')).appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}
