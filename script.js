// Certificate Database
const certificates = {
    'REG001': {
        name: 'John Doe',
        department: 'Computer Science',
        institute: 'ABC Institute of Technology',
        status: 'Active'
    },
    'REG002': {
        name: 'Jane Smith',
        department: 'Electronics & Communication',
        institute: 'XYZ University',
        status: 'Active'
    },
    'REG003': {
        name: 'Mike Johnson',
        department: 'Mechanical Engineering',
        institute: 'Tech Academy',
        status: 'Active'
    },
    'REG004': {
        name: 'Sarah Williams',
        department: 'Civil Engineering',
        institute: 'Engineering College',
        status: 'Expired'
    }
};

function verifyCertificate() {
    const registrationID = document.getElementById('registrationID').value.trim().toUpperCase();
    const detailsSection = document.getElementById('detailsSection');
    const errorSection = document.getElementById('errorSection');
    const errorMessage = document.getElementById('errorMessage');

    // Reset sections
    detailsSection.style.display = 'none';
    errorSection.style.display = 'none';

    // Validate input
    if (!registrationID) {
        errorMessage.textContent = '⚠️ Please enter a Registration ID';
        errorSection.style.display = 'block';
        return;
    }

    // Search for certificate
    if (certificates[registrationID]) {
        const cert = certificates[registrationID];
        
        // Populate details
        document.getElementById('studentName').textContent = cert.name;
        document.getElementById('department').textContent = cert.department;
        document.getElementById('institute').textContent = cert.institute;
        document.getElementById('status').textContent = cert.status;

        // Show details section
        detailsSection.style.display = 'block';

        // Scroll to details
        detailsSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        errorMessage.textContent = '❌ Certificate not found. Please check your Registration ID and try again.';
        errorSection.style.display = 'block';
    }
}

function resetForm() {
    document.getElementById('registrationID').value = '';
    document.getElementById('detailsSection').style.display = 'none';
    document.getElementById('errorSection').style.display = 'none';
    document.getElementById('registrationID').focus();
}

// Allow Enter key to verify
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('registrationID').addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            verifyCertificate();
        }
    });
});

// Test Registration IDs:
// REG001, REG002, REG003, REG004