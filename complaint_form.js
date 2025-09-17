// Districts of Nepal by Province
document.addEventListener('DOMContentLoaded', function () {

        const districtsByProvince = {
            province1: [
                'Bhojpur', 'Dhankuta', 'Ilam', 'Jhapa', 'Khotang', 'Morang', 
                'Okhaldhunga', 'Panchthar', 'Sankhuwasabha', 'Solukhumbu', 
                'Sunsari', 'Taplejung', 'Terhathum', 'Udayapur'
            ],
            madhesh: [
                'Bara', 'Dhanusha', 'Mahottari', 'Parsa', 'Rautahat', 
                'Saptari', 'Sarlahi', 'Siraha'
            ],
            bagmati: [
                'Bhaktapur', 'Chitwan', 'Dhading', 'Dolakha', 'Kathmandu', 
                'Kavrepalanchok', 'Lalitpur', 'Makwanpur', 'Nuwakot', 
                'Ramechhap', 'Rasuwa', 'Sindhuli', 'Sindhupalchok'
            ],
            gandaki: [
                'Baglung', 'Gorkha', 'Kaski', 'Lamjung', 'Manang', 'Mustang', 
                'Myagdi', 'Nawalparasi East', 'Parbat', 'Syangja', 'Tanahun'
            ],
            lumbini: [
                'Arghakhanchi', 'Banke', 'Bardiya', 'Dang', 'Gulmi', 'Kapilvastu', 
                'Nawalparasi West', 'Palpa', 'Pyuthan', 'Rolpa', 'Rupandehi', 'Rukum East'
            ],
            karnali: [
                'Dailekh', 'Dolpa', 'Humla', 'Jajarkot', 'Jumla', 'Kalikot', 
                'Mugu', 'Rukum West', 'Salyan', 'Surkhet'
            ],
            sudurpaschim: [
                'Achham', 'Baitadi', 'Bajhang', 'Bajura', 'Dadeldhura', 
                'Darchula', 'Doti', 'Kailali', 'Kanchanpur'
            ]
        };

        // DOM Elements
        const provinceSelect = document.getElementById('province');
        const districtSelect = document.getElementById('district');
        const fileInput = document.getElementById('file');
        const fileNameDisplay = document.getElementById('file-name');
        const complaintForm = document.getElementById('complaintForm');
        const successMessage = document.getElementById('successMessage');
        const errorMessage = document.getElementById('errorMessage');
        const complaintIdDisplay = document.getElementById('complaintId');

        // Update districts based on province selection
        provinceSelect.addEventListener('change', function() {
            const selectedProvince = this.value;
            
            // Clear current options
            districtSelect.innerHTML = '<option value="">Select District</option>';
            
            // Populate districts for selected province
            if (selectedProvince && districtsByProvince[selectedProvince]) {
                districtsByProvince[selectedProvince].forEach(district => {
                    const option = document.createElement('option');
                    option.value = district.toLowerCase().replace(/\s+/g, '-');
                    option.textContent = district;
                    districtSelect.appendChild(option);
                });
                
                districtSelect.disabled = false;
            } else {
                districtSelect.disabled = true;
            }
        });

        // Display file name when selected
        fileInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                const fileName = this.files[0].name;
                fileNameDisplay.textContent = `Selected file: ${fileName}`;
                
                // Validate file type
                const fileExtension = fileName.split('.').pop().toLowerCase();
                if (fileExtension !== 'pdf') {
                    fileNameDisplay.textContent = 'Please select a PDF file';
                    fileNameDisplay.style.color = '#DC143C';
                    this.value = ''; // Clear the file input
                } else {
                    fileNameDisplay.style.color = '#003893';
                }
            } else {
                fileNameDisplay.textContent = '';
            }
        });

        // Handle form submission
        complaintForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            const isValid = validateForm();
            
            if (isValid) {
                // Generate a unique complaint ID
                const complaintId = generateComplaintId();
                
                // Get form data
                const formData = {
                    id: complaintId,
                    name: document.getElementById('name').value,
                    citizenship: document.getElementById('citizenship').value,
                    contact: document.getElementById('contact').value,
                    email: document.getElementById('email').value,
                    province: provinceSelect.options[provinceSelect.selectedIndex].text,
                    district: districtSelect.options[districtSelect.selectedIndex].text,
                    local: document.getElementById('local').value,
                    ward: document.getElementById('ward').value,
                    department: document.getElementById('department').options[document.getElementById('department').selectedIndex].text,
                    subject: document.getElementById('subject').value,
                    complaint: document.getElementById('complaint').value,
                    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
                    status: 'pending',
                    summary: document.getElementById('complaint').value.substring(0, 150) + '...'
                };
                
                // Save to localStorage
                saveComplaint(formData);
                
                // Display success message
                complaintIdDisplay.textContent = complaintId;
                successMessage.style.display = 'block';
                errorMessage.style.display = 'none';
                
                // Reset form after 3 seconds
                setTimeout(function() {
                    complaintForm.reset();
                    successMessage.style.display = 'none';
                    fileNameDisplay.textContent = '';
                }, 5000);
            } else {
                // Display error message
                errorMessage.style.display = 'block';
                
                // Hide error message after 3 seconds
                setTimeout(function() {
                    errorMessage.style.display = 'none';
                }, 3000);
            }
        });

        // Form validation
        function validateForm() {
            const requiredFields = document.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#DC143C';
                } else {
                    field.style.borderColor = '#ddd';
                }
            });
            
            return isValid;
        }

        // Generate unique complaint ID
        function generateComplaintId() {
            const date = new Date();
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
            
            return `C${year}${month}${day}-${random}`;
        }

        // Save complaint to localStorage
        function saveComplaint(complaint) {
            // Get existing complaints
            let complaints = JSON.parse(localStorage.getItem('complaints')) || [];
            
            // Add new complaint
            complaints.unshift(complaint);
            
            // Save back to localStorage
            localStorage.setItem('complaints', JSON.stringify(complaints));
        }
        });
