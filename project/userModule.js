function formatUserDetails(firstname, lastname, phone, email) {
    return `
        <h2>User Details</h2>
        <p><b>First Name:</b> ${firstname}</p>
        <p><b>Last Name:</b> ${lastname}</p>
        <p><b>Phone Number:</b> ${phone}</p>
        <p><b>Email:</b> ${email}</p>
    `;
}

module.exports = {
    formatUserDetails
};