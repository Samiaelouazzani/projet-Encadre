// Initialize Three.js scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('container').appendChild(renderer.domElement);

// Add ambient light
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

// Add directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 10, 5);
scene.add(directionalLight);

// Camera position
camera.position.set(0, 0, 10);

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Slide data
const slides = [
    {
        title: "Introduction",
        content: "Responsible consumption and production, as outlined in the United Nations Sustainable Development Goal 12 (SDG 12), focuses on promoting sustainable resource use, minimizing waste, and decoupling economic growth from environmental degradation. In the context of \"informatique responsable\" or green IT (green computing), this translates to environmentally sustainable practices in the design, manufacture, use, and disposal of information and communication technology (ICT) systems. Green IT aims to reduce the environmental impact of computing, which paradoxically can both enable sustainability solutions (e.g., remote work reducing emissions) and contribute to challenges (e.g., high energy use in data centers). This compilation draws from global frameworks like SDG 12, emphasizing a circular economy approach to address climate change, resource depletion, and pollution. Key themes include energy efficiency, waste reduction, and sustainable practices across IT lifecycles, with relevance to global perspectives including SDGs."
    },
    {
        title: "Key Concepts and Definitions",
        content: "### Responsible Consumption and Production (SDG 12)\nSDG 12, titled \"Ensure Sustainable Consumption and Production Patterns,\" promotes efficient natural resource management, waste reduction through prevention, recycling, and reuse, and sustainable practices in businesses and public procurement. It advocates for a circular economy to minimize resource extraction, fossil fuel use, emissions, and environmental impacts. Targets include halving global food waste by 2030 (though IT-related waste like e-waste is more pertinent here), achieving environmentally sound chemical and waste management, and rationalizing fossil-fuel subsidies. Indicators measure progress, such as material footprint (global domestic material consumption reached 14.2 tons per capita in 2022, up 23.3% from 2015) and e-waste generation (7.8 kg per capita in 2022, with only 22.3% properly managed).\n\n### Green Computing (Informatique Responsable)\nGreen computing, or green IT, refers to the environmentally sustainable design, manufacture, use, and disposal of ICT systems. It integrates principles like energy efficiency optimization, sustainable resource use, responsible consumption (e.g., mindful IT resource use), and production (e.g., eco-friendly manufacturing). A holistic system approach covers hardware, software, data centers, networks, and user behaviors. Key principles include minimizing carbon emissions, conserving resources, and supporting circular economy principles, aligning with SDG 12 and the Paris Agreement. Green IT addresses IT's dual role: enabling decarbonization (e.g., digital tools for sustainable consumption) while mitigating its 5-9% share of global electricity use and 1-2% of emissions."
    },
    {
        title: "Examples of Sustainable Practices",
        content: "Green IT practices focus on responsible consumption (efficient use) and production (eco-friendly creation), drawing from SDG 12 targets like waste reduction (12.5) and sustainable resource management (12.2):\n\n- **Product Longevity and Circular Design**: Extending device lifecycles through upgradability and modularity (e.g., upgrading RAM instead of replacing PCs). Manufacturing accounts for up to 70% of a PC's ecological footprint, so prolonging use reduces impacts. Recycling e-waste prevents landfill toxins like lead and mercury, complying with directives like the WEEE Directive.\n\n- **Data Center Optimization**: Efficient cooling, on-site renewable energy, and waste heat reuse. Data centers consume 1.1-1.5% of global electricity (up to 415 TWh in 2024, projected to 945 TWh by 2030 with AI growth). Practices include virtualization (reducing server energy by 50%) and terminal servers (cutting energy by up to 1/8).\n\n- **Software and Algorithmic Efficiency**: Using efficient algorithms (e.g., hashed searches over linear) and data compression to reduce computational resources. Cloud and edge computing migrate to hyperscale providers for 30-90% energy savings, while remote work and VoIP cut office energy (e.g., U.S. offices use 23 kWh/sq ft annually).\n\n- **Power Management**: Implementing ACPI standards for sleep modes, undervolting CPUs, efficient power supplies (80%+ efficiency), and low-power components like SSDs over HDDs. LED displays and dark modes save energy on OLED screens.\n\n- **Sustainable Procurement and Reporting**: Companies adopt sustainable practices, integrating into reporting (96% of world's 250 largest companies publish sustainability reports). Public procurement policies in 67 countries promote green IT.\n\n- **Global Examples**: Japan's food waste reduction via education parallels IT e-waste initiatives; UK's retail waste cuts inform corporate IT sustainability; Basel Convention's plastic waste controls apply to electronics."
    },
    {
        title: "Benefits",
        content: "Green IT offers environmental, economic, and social advantages, supporting SDG 12's goals:\n\n- **Environmental**: Reduces carbon emissions (e.g., data centers' 1-2% global share; AI could double demand to 945 TWh by 2030). Minimizes e-waste (annual global e-waste significant, with 80% recycled material improperly disposed abroad) and promotes renewables, aiding circular economies.\n\n- **Economic**: Lowers energy costs (up to 40% via smart routing) and operational expenses (e.g., reduced cooling). Enhances competitiveness through green tech innovation.\n\n- **Social**: Improves worker satisfaction via remote work, reduces health risks from e-waste, and aligns with SDGs for sustainable development. Fosters ethical supply chains and global citizenship education (SDG 12.8).\n\n- **Broader Impact**: Enables decarbonization (e.g., online shopping cuts travel emissions) while mitigating IT's environmental footprint."
    },
    {
        title: "Challenges",
        content: "Despite benefits, green IT faces hurdles aligned with SDG 12's progress gaps:\n\n- **Trade-offs and Rebound Effects**: Efficiency gains can increase consumption (e.g., faster algorithms enabling more processing). Digitalization raises energy demand by 4-5% annually, outpacing reductions.\n\n- **Complexity and Measurement**: Balancing IT sustainability requires holistic strategies; inconsistent carbon tracking in clouds overlooks embodied carbon (e.g., device manufacturing).\n\n- **Scalability and Barriers**: Rapid tech growth (e.g., AI, IoT) drives energy use; low recycling rates (14% in U.S. for 2006-2009) and high upfront costs hinder adoption. Uneven policy distribution (79% from high-income countries) and fossil-fuel subsidies ($1.10 trillion in 2023) impede transitions.\n\n- **Global Disparities**: Developing countries lag in tech capacity (SDG 12.A), with material footprints rising 132% in regions like Latin America/Caribbean."
    },
    {
        title: "Statistics",
        content: "Key data highlights IT's role in SDG 12:\n\n- **Energy and Emissions**: ICT uses 5-9% of global electricity (1-2% of emissions). Data centers: 1.1-1.5% of world electricity (~415 TWh in 2024). A desktop PC emits ~679 kg CO2e over 4 years vs. 286 kg for a laptop; Google searches: 0.2-7g CO2 each.\n\n- **Waste and Resources**: E-waste: 7.8 kg per capita in 2022 (up from 6.2 kg in 2015), 22.3% properly managed. Global domestic material consumption: 14.2 tons per capita (up 23.3% from 2015). Material footprint: 85.9 billion tons in 2017 (up 17.4% since 2010).\n\n- **Progress and Trends**: 96% of large companies report sustainability (up from 64% in 2015). Fossil-fuel subsidies down 34% to $1.10 trillion in 2023. Virtualization reduces server energy by 50%; LED displays cut power use.\n\n- **Projections**: AI could double data center energy to 945 TWh by 2030. Digitalization increases energy demand 4-5% annually."
    },
    {
        title: "Strategies to Promote Sustainable Consumption and Production in IT",
        content: "To advance green IT and SDG 12:\n\n- **Regulations and Policies**: Enforce standards like Energy Star (tiered ratings) and WEEE Directive. Governments lead via frameworks like the EU Green Deal (climate-neutral data centers by 2030) and U.S. initiatives ($90B ARRA for green tech).\n\n- **Industry Initiatives**: Groups like Green Grid and Climate Savers promote benchmarks (e.g., SPECpower, Green500). Certifications like EPEAT rate products; carbon-aware computing routes to greener sources.\n\n- **Education and Awareness**: Programs from universities (e.g., ANU's ICT Sustainability) and certifications (GCI, ISEB) train professionals. Campaigns like Greenpeace's #ClickClean pressure firms to use renewables; SDG 12.8 emphasizes global citizenship education.\n\n- **Corporate and Technological Adoption**: Integrate green IT via tools like GreenOps; innovate in efficient algorithms and circular design. Support developing countries with tech capacity (SDG 12.A).\n\n- **Measurement and Incentives**: Develop standardized metrics for carbon tracking; fund research in renewables integration. Rationalize subsidies (SDG 12.C) to reduce wasteful consumption.\n\nBy prioritizing these strategies, IT can mitigate its environmental impact, contribute to SDG 12, and enable sustainable digital transformation globally. For further details, refer to UN SDG reports, IEA analyses, and OECD guidelines."
    }
];

// Create slides with text
const slidePlanes = [];
const canvas = document.createElement('canvas');
const context = canvas.getContext('2d');
canvas.width = 1024;
canvas.height = 768;

slides.forEach((slide, index) => {
    // Clear canvas
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);

    // Draw title
    context.fillStyle = '#2E7D32';
    context.font = 'bold 48px Arial';
    context.textAlign = 'center';
    context.fillText(slide.title, canvas.width / 2, 80);

    // Draw content
    context.fillStyle = '#000000';
    context.font = '24px Arial';
    context.textAlign = 'left';
    const lines = slide.content.split('\n');
    let y = 150;
    lines.forEach(line => {
        if (line.startsWith('###')) {
            context.fillStyle = '#388E3C';
            context.font = 'bold 28px Arial';
            context.fillText(line.replace('### ', ''), 50, y);
            context.fillStyle = '#000000';
            context.font = '24px Arial';
            y += 40;
        } else if (line.startsWith('- **')) {
            context.fillStyle = '#4CAF50';
            context.font = 'bold 26px Arial';
            context.fillText(line.replace('- **', '').replace('**', ''), 50, y);
            context.fillStyle = '#000000';
            context.font = '24px Arial';
            y += 35;
        } else if (line.trim() === '') {
            y += 20;
        } else {
            const words = line.split(' ');
            let currentLine = '';
            words.forEach(word => {
                const testLine = currentLine + word + ' ';
                const metrics = context.measureText(testLine);
                if (metrics.width > 900 && currentLine !== '') {
                    context.fillText(currentLine, 50, y);
                    currentLine = word + ' ';
                    y += 30;
                } else {
                    currentLine = testLine;
                }
            });
            context.fillText(currentLine, 50, y);
            y += 30;
        }
        if (y > canvas.height - 50) return; // Prevent overflow
    });

    // Create texture
    const texture = new THREE.CanvasTexture(canvas);
    const geometry = new THREE.PlaneGeometry(8, 6);
    const material = new THREE.MeshLambertMaterial({ map: texture, side: THREE.DoubleSide });
    const plane = new THREE.Mesh(geometry, material);
    plane.position.set(index * 12 - (slides.length - 1) * 6, 0, 0);
    scene.add(plane);
    slidePlanes.push(plane);
});

// Navigation variables
let currentSlide = 0;
const slideSpacing = 12;

// Keyboard controls
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' && currentSlide < slides.length - 1) {
        currentSlide++;
        moveToSlide(currentSlide);
    } else if (event.key === 'ArrowLeft' && currentSlide > 0) {
        currentSlide--;
        moveToSlide(currentSlide);
    }
});

// Mouse controls (click to navigate)
document.addEventListener('click', (event) => {
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    if (x > 0.5 && currentSlide < slides.length - 1) {
        currentSlide++;
        moveToSlide(currentSlide);
    } else if (x < -0.5 && currentSlide > 0) {
        currentSlide--;
        moveToSlide(currentSlide);
    }
});

// Function to move camera to slide
function moveToSlide(index) {
    const targetX = index * slideSpacing - (slides.length - 1) * 6;
    const tween = new TWEEN.Tween(camera.position)
        .to({ x: targetX }, 1000)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
}

// Include TWEEN.js for smooth transitions
const script = document.createElement('script');
script.src = 'https://cdnjs.cloudflare.com/ajax/libs/tween.js/18.6.4/Tween.min.js';
document.head.appendChild(script);

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    TWEEN.update();
    renderer.render(scene, camera);
}
animate();