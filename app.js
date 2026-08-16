async function handleGenerate() {
  const promptInput = document.getElementById('prompt-input').value.trim();
  const selectedModel = document.getElementById('model-select').value;

  const spinner = document.getElementById('status-spinner');
  const imageContainer = document.getElementById('image-container');
  const generateBtn = document.getElementById('generate-btn');

  if (!promptInput) {
    alert('Please enter a descriptive prompt!');
    return;
  }

  spinner.classList.remove('hidden');
  imageContainer.innerHTML = '';
  generateBtn.disabled = true;

  try {
    const imageElement = await puter.ai.txt2img(promptInput, {
      model: selectedModel
    });

    imageContainer.appendChild(imageElement);
  } catch (error) {
    console.error('Image Generation Error:', error);
    imageContainer.innerHTML = `<p style="color: #ef4444;">Error: ${error.message || 'Failed to generate image.'}</p>`;
  } finally {
    spinner.classList.add('hidden');
    generateBtn.disabled = false;
  }
}