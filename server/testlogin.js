async function testLogin() {
    try {
        const res = await fetch('http://localhost:5000/api/client/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'client@praneshtech.in',
                password: 'client123'
            })
        });
        const data = await res.json();
        if (res.ok) {
            console.log('Login successful:', data.success);
        } else {
            console.error('Login failed:', res.status, data);
        }
    } catch (err) {
        console.error('Network error:', err.message);
    }
}

testLogin();
