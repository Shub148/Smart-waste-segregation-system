// Smart Waste Segregation & Recycling System - JavaScript

// Application data
const appData = {
  wasteTypes: [
    {
      name: "Plastic Bottle",
      category: "Recyclable",
      bin: "Blue Bin",
      tip: "Remove cap and label before disposal",
      impact: "Saves 2000L water, 3.8kg CO2",
      emoji: "🥤"
    },
    {
      name: "Food Waste", 
      category: "Compostable",
      bin: "Green Bin",
      tip: "Can be converted to organic fertilizer",
      impact: "Produces 0.3kg compost, reduces methane",
      emoji: "🍌"
    },
    {
      name: "Metal Can",
      category: "Recyclable", 
      bin: "Blue Bin",
      tip: "Rinse before disposal to avoid contamination",
      impact: "Saves 95% energy vs new production",
      emoji: "🥫"
    },
    {
      name: "Paper",
      category: "Recyclable",
      bin: "Blue Bin", 
      tip: "Keep dry and remove any plastic coating",
      impact: "Saves 17 trees per ton recycled",
      emoji: "📄"
    },
    {
      name: "Glass Bottle",
      category: "Recyclable",
      bin: "Blue Bin",
      tip: "100% recyclable without quality loss",
      impact: "Reduces landfill burden by 1000 years",
      emoji: "🍶"
    },
    {
      name: "Mixed Waste",
      category: "Non-Recyclable",
      bin: "Black Bin",
      tip: "Minimize mixed materials for better sorting",
      impact: "Requires careful disposal management",
      emoji: "🗑️"
    }
  ],
  weeklyData: [
    {day: "Mon", recycled: 45, composted: 23, disposed: 12},
    {day: "Tue", recycled: 52, composted: 28, disposed: 15},
    {day: "Wed", recycled: 38, composted: 31, disposed: 18},
    {day: "Thu", recycled: 61, composted: 25, disposed: 14},
    {day: "Fri", recycled: 89, composted: 34, disposed: 33},
    {day: "Sat", recycled: 73, composted: 41, disposed: 22},
    {day: "Sun", recycled: 56, composted: 38, disposed: 19}
  ]
};

// Application state
let currentSection = 'home';
let selectedWaste = null;
let demoScore = 0;
let demoAttempts = 0;
let weeklyChart = null;
let accuracyChart = null;

// DOM loaded event
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupNavigation();
  setupDemo();
  setupWorkflow();
  setupDashboard();
  setupImpactCalculator();
  setupTechnicalSection();
  console.log('Smart Waste Segregation System initialized successfully!');
}

// Navigation functionality - FIXED
function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const heroButtons = document.querySelectorAll('button[data-section]');
  
  // Handle navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.getAttribute('data-section');
      if (section) {
        switchSection(section);
      }
    });
  });
  
  // Handle hero section buttons
  heroButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const section = button.getAttribute('data-section');
      if (section) {
        switchSection(section);
      }
    });
  });
}

function switchSection(sectionId) {
  console.log('Switching to section:', sectionId);
  
  // Hide all sections
  const allSections = document.querySelectorAll('.section');
  allSections.forEach(section => {
    section.classList.add('hidden');
  });
  
  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.remove('hidden');
    console.log('Showing section:', sectionId);
  } else {
    console.error('Section not found:', sectionId);
    return;
  }
  
  // Update nav active state
  const allNavLinks = document.querySelectorAll('.nav-link');
  allNavLinks.forEach(link => {
    link.classList.remove('active');
  });
  
  // Find and activate the correct nav link
  const activeLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }
  
  currentSection = sectionId;
  
  // Initialize section-specific functionality
  if (sectionId === 'dashboard') {
    setTimeout(() => {
      initializeDashboard();
    }, 100);
  }
}

// Demo section functionality - FIXED
function setupDemo() {
  const wasteItemBtns = document.querySelectorAll('.waste-item-btn');
  const scanBtn = document.getElementById('scanBtn');
  const selectedWasteEl = document.getElementById('selectedWaste');
  
  wasteItemBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Remove previous selection
      wasteItemBtns.forEach(b => b.classList.remove('selected'));
      
      // Select current item
      btn.classList.add('selected');
      selectedWaste = btn.getAttribute('data-waste');
      
      // Update display
      const wasteData = getWasteData(selectedWaste);
      if (wasteData) {
        selectedWasteEl.innerHTML = `<div class="selected-waste">${wasteData.emoji}</div>`;
        
        // Enable scan button
        scanBtn.disabled = false;
        scanBtn.style.opacity = '1';
      }
    });
  });
  
  if (scanBtn) {
    scanBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (selectedWaste) {
        performScan();
      }
    });
  }
}

function getWasteData(wasteKey) {
  const wasteMap = {
    'plastic': appData.wasteTypes[0],
    'food': appData.wasteTypes[1],
    'metal': appData.wasteTypes[2],
    'paper': appData.wasteTypes[3],
    'glass': appData.wasteTypes[4],
    'mixed': appData.wasteTypes[5]
  };
  return wasteMap[wasteKey];
}

function performScan() {
  const scannerAnimation = document.querySelector('.scanner-animation');
  const resultsDisplay = document.getElementById('resultsDisplay');
  const scanBtn = document.getElementById('scanBtn');
  
  if (!scannerAnimation || !resultsDisplay) {
    console.error('Required elements not found for scanning');
    return;
  }
  
  // Disable scan button during processing
  scanBtn.disabled = true;
  scanBtn.textContent = 'Scanning...';
  
  // Show scanning animation
  scannerAnimation.classList.remove('hidden');
  
  // Simulate AI processing delay
  setTimeout(() => {
    scannerAnimation.classList.add('hidden');
    showClassificationResult();
    
    // Re-enable scan button
    scanBtn.disabled = false;
    scanBtn.textContent = 'Scan & Classify';
  }, 2500);
}

function showClassificationResult() {
  const wasteData = getWasteData(selectedWaste);
  const resultsDisplay = document.getElementById('resultsDisplay');
  
  if (!wasteData || !resultsDisplay) {
    console.error('Unable to show classification result');
    return;
  }
  
  // Update score
  demoAttempts++;
  demoScore++;
  updateDemoScore();
  
  // Get bin color
  const binColor = getBinColor(wasteData.bin);
  
  resultsDisplay.innerHTML = `
    <h3>Classification Results</h3>
    <div class="classification-result">
      <div class="result-waste">${wasteData.emoji}</div>
      <div class="result-category">${wasteData.category}</div>
      <div class="result-bin" style="background: ${binColor}; color: white; padding: 8px 16px; border-radius: 20px; display: inline-block; margin: 8px 0;">
        ${wasteData.bin}
      </div>
      <div class="result-tip" style="background: var(--color-bg-8); padding: 16px; border-radius: 8px; margin: 16px 0;">
        <strong>Tip:</strong> ${wasteData.tip}
      </div>
      <div class="result-impact" style="color: var(--color-success); font-weight: 500;">
        <strong>Impact:</strong> ${wasteData.impact}
      </div>
    </div>
  `;
}

function getBinColor(binType) {
  const colors = {
    'Blue Bin': '#2196F3',
    'Green Bin': '#4CAF50',
    'Black Bin': '#757575'
  };
  return colors[binType] || '#757575';
}

function updateDemoScore() {
  const scoreEl = document.getElementById('demoScore');
  const attemptsEl = document.getElementById('demoAttempts');
  
  if (scoreEl) scoreEl.textContent = demoScore;
  if (attemptsEl) attemptsEl.textContent = demoAttempts;
}

// Workflow section functionality - FIXED
function setupWorkflow() {
  const animateBtn = document.getElementById('animateBtn');
  if (animateBtn) {
    animateBtn.addEventListener('click', (e) => {
      e.preventDefault();
      animateWorkflow();
    });
  }
}

function animateWorkflow() {
  const steps = document.querySelectorAll('.workflow-step');
  const animateBtn = document.getElementById('animateBtn');
  
  if (!steps.length) {
    console.error('No workflow steps found');
    return;
  }
  
  // Disable button during animation
  if (animateBtn) {
    animateBtn.disabled = true;
    animateBtn.textContent = 'Animating...';
  }
  
  // Reset all steps
  steps.forEach(step => step.classList.remove('active'));
  
  // Animate each step with delay
  steps.forEach((step, index) => {
    setTimeout(() => {
      step.classList.add('active');
      console.log(`Activating step ${index + 1}`);
    }, index * 800);
  });
  
  // Reset after animation completes and re-enable button
  setTimeout(() => {
    steps.forEach(step => step.classList.remove('active'));
    if (animateBtn) {
      animateBtn.disabled = false;
      animateBtn.textContent = 'Animate Process';
    }
  }, steps.length * 800 + 2000);
}

// Dashboard functionality
function setupDashboard() {
  // Dashboard will be initialized when section is shown
}

function initializeDashboard() {
  console.log('Initializing dashboard...');
  setTimeout(() => {
    createWeeklyChart();
    createAccuracyChart();
    animateBinLevels();
  }, 200);
}

function createWeeklyChart() {
  const ctx = document.getElementById('weeklyChart');
  if (!ctx) {
    console.error('Weekly chart canvas not found');
    return;
  }
  
  // Destroy existing chart if it exists
  if (weeklyChart) {
    weeklyChart.destroy();
  }
  
  try {
    weeklyChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: appData.weeklyData.map(d => d.day),
        datasets: [
          {
            label: 'Recycled',
            data: appData.weeklyData.map(d => d.recycled),
            backgroundColor: '#1FB8CD',
            borderRadius: 6
          },
          {
            label: 'Composted',
            data: appData.weeklyData.map(d => d.composted),
            backgroundColor: '#FFC185',
            borderRadius: 6
          },
          {
            label: 'Disposed',
            data: appData.weeklyData.map(d => d.disposed),
            backgroundColor: '#B4413C',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0,0,0,0.1)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        },
        plugins: {
          legend: {
            position: 'top',
          }
        }
      }
    });
    console.log('Weekly chart created successfully');
  } catch (error) {
    console.error('Error creating weekly chart:', error);
  }
}

function createAccuracyChart() {
  const ctx = document.getElementById('accuracyChart');
  if (!ctx) {
    console.error('Accuracy chart canvas not found');
    return;
  }
  
  // Destroy existing chart if it exists
  if (accuracyChart) {
    accuracyChart.destroy();
  }
  
  try {
    accuracyChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Correct Classification', 'Misclassification'],
        datasets: [{
          data: [94, 6],
          backgroundColor: ['#1FB8CD', '#ECEBD5'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
          }
        }
      }
    });
    console.log('Accuracy chart created successfully');
  } catch (error) {
    console.error('Error creating accuracy chart:', error);
  }
}

function animateBinLevels() {
  const binFills = document.querySelectorAll('.level-fill');
  binFills.forEach(fill => {
    const width = fill.style.width;
    fill.style.width = '0%';
    setTimeout(() => {
      fill.style.width = width;
    }, 500);
  });
}

// Impact Calculator functionality
function setupImpactCalculator() {
  const calculateBtn = document.getElementById('calculateBtn');
  if (calculateBtn) {
    calculateBtn.addEventListener('click', (e) => {
      e.preventDefault();
      calculateImpact();
    });
  }
  
  // Initial calculation
  setTimeout(() => {
    calculateImpact();
  }, 500);
}

function calculateImpact() {
  const householdsInput = document.getElementById('householdsInput');
  const periodsInput = document.getElementById('periodsInput');
  
  const households = parseInt(householdsInput?.value || '1000');
  const months = parseInt(periodsInput?.value || '12');
  
  // Calculate environmental benefits
  const wastePerHousehold = 2.5; // tons per year
  const totalWaste = households * wastePerHousehold * (months / 12);
  const wasteReduced = Math.round(totalWaste * 0.65); // 65% reduction
  const carbonSaved = Math.round(wasteReduced * 2.3); // 2.3 tons CO2 per ton waste
  const waterSaved = Math.round(wasteReduced * 1500); // 1500L per ton
  
  // Calculate economic benefits
  const costPerTon = 5000; // INR
  const costSavings = Math.round(wasteReduced * costPerTon * 0.3); // 30% savings
  const revenuePerTon = 3000; // INR from recyclables
  const revenueGenerated = Math.round(wasteReduced * 0.6 * revenuePerTon); // 60% recyclable
  const jobsPerThousandHouseholds = 5;
  const jobsCreated = Math.round((households / 1000) * jobsPerThousandHouseholds);
  
  // Update display
  const elements = {
    'wasteReduced': wasteReduced.toLocaleString(),
    'carbonSaved': carbonSaved.toLocaleString(),
    'waterSaved': waterSaved.toLocaleString(),
    'costSavings': `₹${costSavings.toLocaleString()}`,
    'revenueGenerated': `₹${revenueGenerated.toLocaleString()}`,
    'jobsCreated': jobsCreated.toString()
  };
  
  Object.entries(elements).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = value;
    }
  });
}

// Technical section functionality
function setupTechnicalSection() {
  const codeTabs = document.querySelectorAll('.code-tab');
  const codeBlocks = document.querySelectorAll('.code-block');
  
  codeTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = tab.getAttribute('data-tab');
      
      // Remove active class from all tabs and blocks
      codeTabs.forEach(t => t.classList.remove('active'));
      codeBlocks.forEach(block => block.classList.add('hidden'));
      
      // Add active class to current tab and show corresponding block
      tab.classList.add('active');
      const targetBlock = document.getElementById(`code-${targetTab}`);
      if (targetBlock) {
        targetBlock.classList.remove('hidden');
      }
    });
  });
}

// Real-time data simulation
function simulateRealTimeData() {
  if (currentSection === 'dashboard') {
    // Update daily stats with small random variations
    const statValues = document.querySelectorAll('.daily-stats .stat-value');
    statValues.forEach((element, index) => {
      if (index < 3) { // Don't update accuracy percentage
        const currentValue = parseInt(element.textContent);
        const variation = Math.floor(Math.random() * 3);
        element.textContent = currentValue + variation;
      }
    });
    
    // Update bin levels
    const binLevels = document.querySelectorAll('.level-fill');
    binLevels.forEach(level => {
      const currentWidth = parseInt(level.style.width);
      const variation = Math.floor(Math.random() * 6) - 3; // -3 to +3
      const newWidth = Math.max(0, Math.min(100, currentWidth + variation));
      level.style.width = newWidth + '%';
      
      // Update percentage display
      const levelInfo = level.closest('.bin-level');
      const percentElement = levelInfo?.querySelector('.level-percent');
      if (percentElement) {
        percentElement.textContent = newWidth + '%';
      }
    });
  }
}

// Start real-time simulation
setInterval(simulateRealTimeData, 10000); // Update every 10 seconds

// Error handling
window.addEventListener('error', (e) => {
  console.error('Application error:', e.error);
});

// Ensure Chart.js is available
function checkChartJS() {
  if (typeof Chart === 'undefined') {
    console.error('Chart.js not loaded properly');
    return false;
  }
  return true;
}

// Wait for Chart.js to load before initializing
function waitForChartJS() {
  if (typeof Chart !== 'undefined') {
    console.log('Chart.js is available');
    return;
  }
  
  setTimeout(waitForChartJS, 100);
}