import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const runVerification = async () => {
    try {
        console.log('1. Testing Health Check...');
        await axios.get('http://localhost:5000/');
        console.log('✅ Server is UP');

        const timestamp = Date.now();

        // 2. Register Student
        console.log('\n2. Registering Student...');
        const student = {
            name: 'Test Student',
            email: `student_${timestamp}@test.com`,
            password: 'password123',
            role: 'student'
        };
        await axios.post(`${API_URL}/auth/register`, student);
        console.log('✅ Student Registered');

        // 3. Register Admin
        console.log('\n3. Registering Admin...');
        const admin = {
            name: 'Test Admin',
            email: `admin_${timestamp}@test.com`,
            password: 'password123',
            role: 'admin'
        };
        await axios.post(`${API_URL}/auth/register`, admin);
        console.log('✅ Admin Registered');

        // 4. Login Admin
        console.log('\n4. Logging in Admin...');
        const adminLogin = await axios.post(`${API_URL}/auth/login`, {
            email: admin.email,
            password: admin.password
        });
        const adminToken = adminLogin.data.token;
        console.log('✅ Admin Logged In');

        // 5. Approve Student
        console.log('\n5. Approving Student...');
        // We need to find the student in pending users
        const pendingRes = await axios.get(`${API_URL}/auth/pending-users`, {
            headers: { Authorization: `Bearer ${adminToken}` }
        });

        // The API returns users without ID in the previous implementation? 
        // Wait, getPendingUsers in authController returns sanitizedUsers which *should* have ID if spread correctly.
        // The User model now has toJSON transform for id.

        // Let's check if we can find our student
        const pendingStudent = pendingRes.data.find((u: any) => u.email === student.email);

        if (pendingStudent) {
            console.log(`Found pending student ID: ${pendingStudent.id}`);
            await axios.put(`${API_URL}/auth/approve/${pendingStudent.id}`, {}, {
                headers: { Authorization: `Bearer ${adminToken}` }
            });
            console.log('✅ Student Approved');
        } else {
            console.warn('⚠️ Student not found in pending list. (Maybe already approved or logic error)');
            // If we can't find them, we can't approve, so login might fail.
        }

        // 6. Login Student
        console.log('\n6. Logging in Student...');
        try {
            const studentLogin = await axios.post(`${API_URL}/auth/login`, {
                email: student.email,
                password: student.password
            });
            const studentToken = studentLogin.data.token;
            console.log('✅ Student Logged In');

            // 7. Fetch Jobs
            console.log('\n7. Fetching Jobs...');
            const jobRes = await axios.get(`${API_URL}/jobs`, {
                headers: { Authorization: `Bearer ${studentToken}` }
            });
            console.log(`✅ Jobs Fetched: ${jobRes.data.length} jobs available`);

        } catch (e: any) {
            console.error('❌ Student Login Failed (likely not approved):', e.response?.data?.message || e.message);
        }

    } catch (error: any) {
        if (error.response) {
            console.error('❌ Verification Failed:', error.response.status, error.response.data);
        } else {
            console.error('❌ Verification Failed:', error.message);
        }
    }
};

runVerification();
