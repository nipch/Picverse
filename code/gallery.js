document.addEventListener('DOMContentLoaded', () => {
    const artworkItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('artworkModal');
    const closeButton = document.querySelector('.close-button');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalArtist = document.getElementById('modalArtist');
    const modalDescription = document.getElementById('modalDescription');
    const modalTags = document.getElementById('modalTags');
    const modalLikes = document.getElementById('modalLikes');
    const modalAiStatus = document.getElementById('modalAiStatus');

    const artworksData = {
        abstract1: {
            imgSrc: './foto/Abstract - Payhip.jpg',
            title: 'Block',
            artist: 'Dana',
            description: 'This abstract painting features geometric compositions in shades of blue, evoking a modern city skyline with a dynamic and energetic feel.',
            tags: ['Abstract', 'Digital Art', 'Portrait'],
            likes: '1,500',
            aiGenerated: 'No'
        },
        abstract2: {
            imgSrc: './foto/5c4dbcad-3583-4339-980d-b0c3d4fdb1e6.jpg',
            title: 'Tree',
            artist: 'Forsaken',
            description: 'A vibrant abstract tree composed of bold, flowing geometruc strokes in warm tones, symbolized energy and harmony.',
            tags: ['Abstract', 'Portrait', 'Geometric'],
            likes: '1,120',
            aiGenerated: 'No'
        },
        abstract3: {
            imgSrc: './foto/foto2.jpg',
            title: 'Dynamics',
            artist: 'Sophia',
            description: 'An expressive, swirling night sky painting capturing intense motion and emotion.',
            tags: ['Abstract', 'Fantasy', 'Motion'],
            likes: '980',
            aiGenerated: 'No'
        },
        abstract4: {
            imgSrc: './foto/f0b0d624-4a49-47cd-983f-5324b1354240.jpg',
            title: 'Bird',
            artist: 'David',
            description: 'A vibrant abstract depiction of a bird , rich in color and texture, radiating liveliness.',
            tags: ['Abstract', 'Vibrant', 'Animal'],
            likes: '1,340',
            aiGenerated: 'Yes'
        },
        abstract5: {
            imgSrc: './foto/c0eaa534-d8fd-424f-991d-99ddd746f4fa.jpg',
            title: 'Sunflowers',
            artist: 'Lory',
            description: 'A striking portrait blending human emotion with nature through vivid sunflower imagery.',
            tags: ['Abstract', 'Minimalist', 'Portrait'],
            likes: '890',
            aiGenerated: 'No'
        },
        landscape1: {
            imgSrc: './foto/foto1.jpg',
            title: 'Green Grass',
            artist: 'Oliver',
            description: 'A peaceful countryside landscape featuring lush green fields and a cozy house under a bright sky, evoking serenity and nostalgia.',
            tags: ['Landscape', 'Nature', 'Serene'],
            likes: '2,100',
            aiGenerated: 'No'
        },
        landscape2: {
            imgSrc: './foto/foto3.jpg',
            title: 'Blue Tide',
            artist: 'Chloe',
            description: 'This artwork captured the power and beauty of ecean waves in traditional japanese style.',
            tags: ['Landscape', 'Ocean', 'Fantasy'],
            likes: '1,850',
            aiGenerated: 'No'
        },
        landscape3: {
            imgSrc: './foto/343b326d-bb11-4e32-860a-f8537389e6ba.jpg',
            title: 'Pan',
            artist: 'Yura',
            description: 'A whimsical and warm depiction of breakfast, blending food and fantasy with playful detail and character like elements.',
            tags: ['Landscape', 'Fantasy', 'Food'],
            likes: '1,600',
            aiGenerated: 'No'
        },
        landscape4: {
            imgSrc: './foto/download.jpg',
            title: 'Coastal',
            artist: 'Grace',
            description: 'A majestic sprawling fantasy city rendered in vivid colors, bridging magical realism with grand architectural imagination.',
            tags: ['Landscape', 'Ocean', 'Coastal'],
            likes: '1,750',
            aiGenerated: 'No'
        },
        landscape5: {
            imgSrc: './foto/679304dd-d496-4256-991c-8670376d3a96.jpg',
            title: 'Blue',
            artist: 'Liam',
            description: 'An impressionist-style painting of water lilies and hanging willows, capturing serenity through soft blue and green hues.',
            tags: ['Landscape', 'Plants', 'Vivid'],
            likes: '2,300',
            aiGenerated: 'Yes'
        },
        portrait1: {
            imgSrc: './foto/d97c6cea-9a43-41f5-926a-7ee9cbdc227e.jpg',
            title: 'Yellow Blue Cloud',
            artist: 'Jackie',
            description: 'A swirling abstract sky of golden yellows and deep blues, evoking a dreamlike atmosphere of cosmic motion.',
            tags: ['Portrait', 'Fantasy', 'Abstract'],
            likes: '1,900',
            aiGenerated: 'No'
        },
        portrait2: {
            imgSrc: './foto/ebb7c6e0-705b-41a0-91a4-b7488f6ce02b.jpg',
            title: 'Moon Behind The Ship',
            artist: 'Bobby',
            description: 'A silhoutte of a ship sailing across the night, dramatically framed by a giant luminous full moon.',
            tags: ['Portrait', 'Fantasy', 'Abstract'],
            likes: '1,700',
            aiGenerated: 'No'
        },
        portrait3: {
            imgSrc: './foto/732ca3e4-6756-4422-badb-3367e868014e.jpg',
            title: 'Jellyfish',
            artist: 'Chen',
            description: 'An abstract burst of electric colors resembling floating jellyfish in a deep mystrious ocean.',
            tags: ['Portrait', 'Animal', 'Ocean'],
            likes: '1,450',
            aiGenerated: 'No'
        },
        portrait4: {
            imgSrc: './foto/5c4dbcad-3583-4339-980d-b0c3d4fdb1e6.jpg',
            title: 'Tree',
            artist: 'Forsaken',
            description: 'A vibrant abstract tree composed of bold, flowing geometruc strokes in warm tones, symbolized energy and harmony.',
            tags: ['Portrait', 'Abstract', 'Geometry'],
            likes: '1,120',
            aiGenerated: 'No'
        },
        portrait5: {
            imgSrc: './foto/c0eaa534-d8fd-424f-991d-99ddd746f4fa.jpg',
            title: 'Sunflowers',
            artist: 'Lory',
            description: 'A striking portrait blending human emotion with nature through vivid sunflower imagery.',
            tags: ['Portrait', 'Abstract', 'Minimalist'],
            likes: '890',
            aiGenerated: 'No'
        }
    };


    artworkItems.forEach(item => {
        item.addEventListener('click', () => {
            const artworkId = item.dataset.artworkId;
            const artwork = artworksData[artworkId];

            if (artwork) {
                modalImage.src = artwork.imgSrc;
                modalImage.alt = artwork.title;
                modalTitle.textContent = artwork.title;
                modalArtist.textContent = `Artist: ${artwork.artist}`;
                modalDescription.textContent = artwork.description;
                modalTags.textContent = `Tags: ${artwork.tags.join(', ')}`;
                modalLikes.textContent = `❤️ ${artwork.likes} Likes`;
                modalAiStatus.textContent = `AI-generated: ${artwork.aiGenerated}`;
                modal.style.display = 'block';
            }
        });
    });

    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });
});