document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('searchForm');
    const searchSection = document.getElementById('searchSection');
    const resultSection = document.getElementById('resultSection');
    const errorMessage = document.getElementById('errorMessage');
    const submitBtn = document.getElementById('submitBtn');

    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('studentName').value.trim();
        const dob = document.getElementById('studentDOB').value;

        // Reset state
        errorMessage.classList.add('hidden');
        submitBtn.disabled = true;
        submitBtn.textContent = "Searching...";

        try {
            const response = await fetch('/api/get-admit-card', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, dob })
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data.error || 'Student not found');

            // Fill Data
            document.getElementById('display-name').textContent = data.name.toUpperCase();
            document.getElementById('display-father').textContent = data.fatherName.toUpperCase();
            
            // Format Date to DD-MM-YYYY
            const d = new Date(data.dob);
            const formattedDate = d.toLocaleDateString('en-GB').replace(/\//g, '-');
            document.getElementById('display-dob').textContent = formattedDate;
            
            document.getElementById('display-class').textContent = data.class;
            document.getElementById('display-center').textContent = data.examCenter;

            // View Switch
            searchSection.classList.add('hidden');
            resultSection.classList.remove('hidden');

        } catch (error) {
            errorMessage.textContent = error.message;
            errorMessage.classList.remove('hidden');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Generate Admit Card";
        }
    });

    // PDF Download
    document.getElementById('downloadPdfBtn').addEventListener('click', () => {
        const element = document.getElementById('admitCard');
        const sName = document.getElementById('display-name').textContent.split(' ')[0];
        
        const opt = {
            margin: 0,
            filename: `AdmitCard_${sName}.pdf`,
            image: { type: 'jpeg', quality: 1 },
            html2canvas: { scale: 3, useCORS: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    });
});