
        document.addEventListener('DOMContentLoaded', function() {
            loadComplaints();
        });
        
        function loadComplaints() {
            const complaintList = document.getElementById('complaint-list');
            
            // Get complaints from localStorage or use sample data if none exist
            let complaints = JSON.parse(localStorage.getItem('complaints')) || [];
            
            if (complaints.length === 0) {
                // Sample data if no complaints exist
                complaints = [
                    {
                        id: "C2025-001",
                        date: "April 18, 2025",
                        subject: "Road Maintenance Required in Pokhara",
                        summary: "The road in Ward 5, Pokhara has many potholes causing accidents and vehicle damage.",
                        department: "Infrastructure",
                        status: "pending",
                        fileUrl: "#"
                    },
                    {
                        id: "C2025-002",
                        date: "April 15, 2025",
                        subject: "Irregular Water Supply in Bhaktapur",
                        summary: "Ward 3 residents are facing irregular water supply for the past two weeks.",
                        department: "Water Resources",
                        status: "inprogress",
                        fileUrl: "#"
                    },
                    {
                        id: "C2025-003",
                        date: "April 10, 2025",
                        subject: "Electricity Issues in Lalitpur",
                        summary: "Frequent power cuts in Ward 8, Lalitpur area without prior notice.",
                        department: "Electricity Authority",
                        status: "resolved",
                        fileUrl: "#"
                    }
                ];
            }
            
            // Clear existing complaints
            complaintList.innerHTML = '';
            
            // Display complaints
            complaints.forEach(complaint => {
                const complaintCard = document.createElement('div');
                complaintCard.className = 'complaint-card';
                
                complaintCard.innerHTML = `
                    <div class="complaint-header">
                        <span class="complaint-id">${complaint.id}</span>
                        <span class="complaint-date">${complaint.date}</span>
                    </div>
                    <h3 class="complaint-subject">${complaint.subject}</h3>
                    <p class="complaint-summary">${complaint.summary}</p>
                    <div class="complaint-footer">
                        <span class="complaint-status status-${complaint.status}">${complaint.status.charAt(0).toUpperCase() + complaint.status.slice(1)}</span>
                        <button class="view-btn" onclick="viewComplaintDetail('${complaint.id}')">View Details</button>
                    </div>
                `;
                
                complaintList.appendChild(complaintCard);
            });
        }
        
        function viewComplaintDetail(complaintId) {
            // In a real application, this would open the PDF from storage
            // For demo, we'll create a simple PDF-like display using data URI
            const complaints = JSON.parse(localStorage.getItem('complaints')) || [];
            const complaint = complaints.find(c => c.id === complaintId);
            
            if (complaint) {
                // Create PDF content (this is just a simulation)
                const pdfContent = `
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>Complaint ${complaintId}</title>
                        <style>
                            body { font-family: Arial; margin: 40px; }
                            h1 { color: #003893; }
                            .header { border-bottom: 2px solid #DC143C; padding-bottom: 10px; margin-bottom: 20px; }
                            .label { font-weight: bold; color: #555; }
                            .section { margin-bottom: 20px; }
                        </style>
                    </head>
                    <body>
                        <div class="header">
                            <h1>Complaint Detail: ${complaintId}</h1>
                            <p>Filed on: ${complaint.date}</p>
                        </div>
                        
                        <div class="section">
                            <p class="label">Subject:</p>
                            <p>${complaint.subject}</p>
                        </div>
                        
                        <div class="section">
                            <p class="label">Department:</p>
                            <p>${complaint.department}</p>
                        </div>
                        
                        <div class="section">
                            <p class="label">Status:</p>
                            <p>${complaint.status.charAt(0).toUpperCase() + complaint.status.slice(1)}</p>
                        </div>
                        
                        <div class="section">
                            <p class="label">Description:</p>
                            <p>${complaint.summary}</p>
                        </div>
                        
                        <div class="section">
                            <p class="label">Official Response:</p>
                            <p>${complaint.status === 'resolved' ? 'This issue has been addressed. Thank you for your patience.' : 
                               complaint.status === 'inprogress' ? 'We are currently working on resolving this issue.' : 
                               'This complaint is under review by the relevant department.'}</p>
                        </div>
                    </body>
                    </html>
                `;
                
                // Open in new window
                const newWindow = window.open('', '_blank');
                newWindow.document.write(pdfContent);
                newWindow.document.close();
            }
        }
