const axios = require('axios');

async function testSetup() {
  console.log('🌱 BloomWatch Setup Test');
  console.log('========================');
  
  try {
    // Test backend API
    console.log('🔍 Testing backend API...');
    const backendResponse = await axios.get('http://localhost:5000/api/health', { timeout: 5000 });
    console.log('✅ Backend API is running:', backendResponse.data);
    
    // Test bloom data endpoint
    console.log('🔍 Testing bloom data endpoint...');
    const bloomResponse = await axios.get('http://localhost:5000/api/bloom-data', { timeout: 5000 });
    console.log('✅ Bloom data endpoint working:', bloomResponse.data.total_points, 'data points');
    
    // Test insights endpoint
    console.log('🔍 Testing insights endpoint...');
    const insightsResponse = await axios.get('http://localhost:5000/api/insights', { timeout: 5000 });
    console.log('✅ Insights endpoint working:', Object.keys(insightsResponse.data.regional_stats).length, 'regions');
    
    console.log('\n🎉 All tests passed! BloomWatch is ready to use.');
    console.log('📍 Access points:');
    console.log('   Frontend: http://localhost:3000');
    console.log('   Dashboard: http://localhost:3000/dashboard');
    console.log('   Backend API: http://localhost:5000');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('   1. Make sure backend is running: npm run backend');
    console.log('   2. Make sure frontend is running: npm run dev');
    console.log('   3. Check if ports 3000 and 5000 are available');
  }
}

// Run test after a short delay to allow servers to start
setTimeout(testSetup, 3000);
