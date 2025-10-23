// Wait until the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Select the main container where the button should be inserted
    const container = document.querySelector('._1d9f2970-document_actions-outcomeDocumentActionsFull');

    if (container) {
        // Create a new button wrapper div
        const newButtonDiv = document.createElement('div');
        newButtonDiv.classList.add(
            'fal6plv', 'navigation-outcomeBtn_flwsdcj', 'navigation-outcomeBtnBorders_f1kskyj5',
            'new-custom-button', // Custom class to identify and style it
        );
        newButtonDiv.setAttribute('role', 'button');
        newButtonDiv.setAttribute('aria-label', 'Custom Button');
        newButtonDiv.setAttribute('data-disabled', 'false');
        newButtonDiv.setAttribute('data-active', 'false');
        newButtonDiv.setAttribute('data-hovered', 'false');
        newButtonDiv.setAttribute('tabindex', '0');

        // Set the inner HTML (e.g., text or icon)
        newButtonDiv.innerHTML = '<span>Custom Action</span>';

        // Add an event listener to handle clicks
        newButtonDiv.addEventListener('click', () => {
            alert('Custom button clicked!');
            // Add any additional functionality here
        });

        // Insert a delimiter div for spacing, similar to the others
        const delimiterDiv = document.createElement('div');
        delimiterDiv.classList.add('_125f994b-document_actions-buttonsDelimiter');

        // Append the new button and delimiter to the container
        container.appendChild(delimiterDiv);
        container.appendChild(newButtonDiv);
    } else {
        console.error("Button container not found.");
    }
});
