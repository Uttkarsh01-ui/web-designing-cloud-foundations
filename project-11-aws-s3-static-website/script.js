// S3 Checklist Tracker JS
function updateProgress() {
    const checkboxes = document.querySelectorAll('.checklist input[type="checkbox"]');
    let checkedCount = 0;
    checkboxes.forEach(cb => {
        if (cb.checked) checkedCount++;
    });

    const progressText = document.getElementById('progressText');
    progressText.textContent = `${checkedCount} of ${checkboxes.length} completed`;

    if (checkedCount === checkboxes.length) {
        progressText.innerHTML = '<span style="color:#16a34a;">All Steps Complete! Website is live on AWS S3!</span>';
    }
}
