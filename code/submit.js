document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('artSubmissionForm');
    const emailInput = document.getElementById('email');
    const titleInput = document.getElementById('title');
    const descriptionTextarea = document.getElementById('description');
    const tagsSelect = document.getElementById('tags');
    const artworkFileInput = document.getElementById('artworkFile');
    const aiGeneratedRadios = document.querySelectorAll('input[name="isAiGenerated"]');

    const emailError = document.getElementById('emailError');
    const titleError = document.getElementById('titleError');
    const descriptionError = document.getElementById('descriptionError');
    const tagsError = document.getElementById('tagsError');
    const artworkFileError = document.getElementById('artworkFileError');
    const aiError = document.getElementById('aiError');

    function showError(element, message, errorSpan) {
        element.classList.add('invalid');
        errorSpan.textContent = message;
    }

    function clearError(element, errorSpan) {
        element.classList.remove('invalid');
        errorSpan.textContent = '';
    }

    function validateEmail() {
        const emailValue = emailInput.value.trim();
        if (emailValue === '') {
            showError(emailInput, 'Email address is required.', emailError);
            return false;
        }
        if (emailValue.indexOf('@') === -1 || emailValue.indexOf('.') === -1 || emailValue.indexOf('@') > emailValue.lastIndexOf('.')) {
            showError(emailInput, 'Please enter a valid email address (e.g., user@example.com).', emailError);
            return false;
        }
        clearError(emailInput, emailError);
        return true;
    }

    function validateLength(inputElement, min, max, errorSpan, fieldName) {
        const value = inputElement.value.trim();
        if (value === '') {
            showError(inputElement, `${fieldName} is required.`, errorSpan);
            return false;
        }
        if (value.length < min) {
            showError(inputElement, `${fieldName} must be at least ${min} characters long.`, errorSpan);
            return false;
        }
        if (value.length > max) {
            showError(inputElement, `${fieldName} cannot exceed ${max} characters.`, errorSpan);
            return false;
        }
        clearError(inputElement, errorSpan);
        return true;
    }

    function validateTags() {
        const selectedOptions = Array.from(tagsSelect.selectedOptions);
        if (selectedOptions.length === 0) {
            showError(tagsSelect, 'Please select at least one tag.', tagsError);
            return false;
        }
        if (selectedOptions.length > 3) {
            showError(tagsSelect, 'You can select a maximum of 3 tags.', tagsError);
            return false;
        }
        clearError(tagsSelect, tagsError);
        return true;
    }

    function validateArtworkFile() {
        const file = artworkFileInput.files[0];
        if (!file) {
            showError(artworkFileInput, 'Please upload an artwork file.', artworkFileError);
            return false;
        }

        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
        const maxFileSizeMB = 5;
        const maxFileSize = maxFileSizeMB * 1024 * 1024; 

        let isValidType = false;
        for (let i = 0; i < allowedTypes.length; i++) {
            if (file.type === allowedTypes[i]) {
                isValidType = true;
                break;
            }
        }

        if (!isValidType) {
            showError(artworkFileInput, 'Unsupported file type. Please upload a JPG, PNG, GIF, or PDF.', artworkFileError);
            return false;
        }

        if (file.size > maxFileSize) {
            showError(artworkFileInput, `File size exceeds ${maxFileSizeMB}MB.`, artworkFileError);
            return false;
        }

        clearError(artworkFileInput, artworkFileError);
        return true;
    }

    function validateAiConfirmation() {
        let isSelected = false;
        for (let i = 0; i < aiGeneratedRadios.length; i++) {
            if (aiGeneratedRadios[i].checked) {
                isSelected = true;
                break;
            }
        }
        if (!isSelected) {
            showError(aiGeneratedRadios[0].closest('.form-group'), 'Please confirm if the artwork is AI-generated.', aiError);
            return false;
        }
        clearError(aiGeneratedRadios[0].closest('.form-group'), aiError);
        return true;
    }

    emailInput.addEventListener('blur', validateEmail); 
    titleInput.addEventListener('blur', () => validateLength(titleInput, 3, 100, titleError, 'Artwork title'));
    descriptionTextarea.addEventListener('blur', () => validateLength(descriptionTextarea, 20, 500, descriptionError, 'Description'));
    tagsSelect.addEventListener('change', validateTags);
    artworkFileInput.addEventListener('change', validateArtworkFile);
    aiGeneratedRadios.forEach(radio => {
        radio.addEventListener('change', validateAiConfirmation);
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault(); 
        const isEmailValid = validateEmail();
        const isTitleValid = validateLength(titleInput, 3, 100, titleError, 'Artwork title');
        const isDescriptionValid = validateLength(descriptionTextarea, 20, 500, descriptionError, 'Description');
        const isTagsValid = validateTags();
        const isArtworkFileValid = validateArtworkFile();
        const isAiConfirmationValid = validateAiConfirmation();

        if (isEmailValid && isTitleValid && isDescriptionValid && isTagsValid && isArtworkFileValid && isAiConfirmationValid) {
            alert('Form submitted successfully!');
            form.reset();
        } else {
            alert('Please fix the errors');
        }
    });
});