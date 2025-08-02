
const donors = [
  { name: "Rahul Sharma", district: "agra", bloodGroup: "a+", pincode: "282001", contact: "9876543210", whatsapp: "9876543210", lastDonated: "2023-05-15" },
  { name: "Neha Singh", district: "lucknow", bloodGroup: "b+", pincode: "226001", contact: "9123456789", whatsapp: "9123456789", lastDonated: "2023-03-10" },
  { name: "Amit Kumar", district: "varanasi", bloodGroup: "o-", pincode: "221001", contact: "9988776655", whatsapp: "9988776655", lastDonated: "2023-06-01" },
];

function normalizePincode(pincode) {
  return pincode.replace(/\s|-/g, '').toLowerCase();
}

function pincodeMatches(donorPincode, searchPincode) {
  if (!searchPincode) return true;
  return normalizePincode(donorPincode).startsWith(normalizePincode(searchPincode));
}

const searchForm = document.getElementById('searchForm');
const resultsDiv = document.getElementById('results');

if (searchForm && resultsDiv) {
  searchForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const district = document.getElementById('searchDistrict').value.trim().toLowerCase();
    const bloodGroup = document.getElementById('searchBloodGroup').value.trim().toLowerCase();
    const pincode = document.getElementById('searchPincode').value.trim();

    resultsDiv.innerHTML = '';

    const filteredDonors = donors.filter(donor => {
      const districtMatch = (district === 'all') || (donor.district.toLowerCase() === district);
      const bloodGroupMatch = (bloodGroup === 'all') || (donor.bloodGroup.toLowerCase() === bloodGroup);
      const pincodeMatch = pincodeMatches(donor.pincode, pincode);
      return districtMatch && bloodGroupMatch && pincodeMatch;
    });

    if (filteredDonors.length === 0) {
      resultsDiv.innerHTML = '<p>No donors found matching your criteria.</p>';
      return;
    }

    let html = '<h3>Search Results:</h3><ul>';
    filteredDonors.forEach(donor => {
      html += `
        <li>
          <strong>Name:</strong> ${donor.name}<br>
          <strong>District:</strong> ${donor.district.replace(/-/g, ' ')}<br>
          <strong>Blood Group:</strong> ${donor.bloodGroup.toUpperCase()}<br>
          <strong>Pincode:</strong> ${donor.pincode}<br>
          <strong>Mobile:</strong> <a href="tel:${donor.contact}">${donor.contact}</a><br>
          <strong>WhatsApp:</strong> <a href="https://wa.me/${donor.whatsapp}" target="_blank">${donor.whatsapp}</a> ✅<br>
          <strong>Last Donated:</strong> ${donor.lastDonated}
        </li>
      `;
    });
    html += '</ul>';

    resultsDiv.innerHTML = html;
  });
}

// --- REGISTER FORM LOGIC ---
const registerForm = document.getElementById('registerForm');
const messageDiv = document.getElementById('message');


if (registerForm && messageDiv) {
  registerForm.addEventListener('submit', function (e) {
    e.preventDefault();

    
    messageDiv.textContent = '';

    const district = (document.getElementById('registerDistrict') || {}).value?.trim().toLowerCase() || '';
    const bloodGroup = (document.getElementById('registerBloodGroup') || {}).value?.trim().toLowerCase() || '';
    const pincode = (document.getElementById('registerPincode') || {}).value?.trim() || '';
    const name = (document.getElementById('name') || {}).value?.trim() || '';
    const contact = (document.getElementById('contact_no') || {}).value?.trim() || '';
    const whatsapp = (document.getElementById('whatsapp') || {}).value?.trim() || '';
    const lastDonated = (document.getElementById('date') || {}).value || '';

    console.log('Form data:', { district, bloodGroup, pincode, name, contact, whatsapp, lastDonated });

    // Validation
    if (!district || district === 'all' || !bloodGroup || bloodGroup === 'all' || !pincode || !name || !contact) {
      messageDiv.textContent = 'Please fill all required fields properly.';
      messageDiv.style.color = 'red';
      return;
    }

    
    const duplicate = donors.find(d => d.contact === contact);
    if (duplicate) {
      messageDiv.textContent = 'This contact is already registered.';
      messageDiv.style.color = 'red';
      return;
    }

    // Add donor
    donors.push({
      name,
      district,
      bloodGroup,
      pincode,
      contact,
      whatsapp,
      lastDonated
    });

    messageDiv.textContent = 'Thank you for registering as a donor!';
    messageDiv.style.color = 'green';

    registerForm.reset();
  });
}
