    document.getElementById('customForm').addEventListener('submit', function(event) {
      let form = this;
      let valid = true;

      
      // Name validation starts here
      let nameInputf = form.firstName;
      let nameErrorf = document.getElementById('nameErrorf');
      if (!nameInputf.value.trim()) {
        nameInputf.classList.add('is-invalid');
        nameErrorf.textContent = 'Please enter your first name ';
        valid = false;
      } 
      else if(/\d/.test(nameInputf.value)){
        nameInputf.classList.add('is-invalid');
        nameErrorf.textContent = 'Name should not contain numbers';
        valid = false;
      }
      else if(/[!@#$%^&*().]/.test(nameInputf.value)){
        nameInputf.classList.add('is-invalid');
        nameErrorf.textContent = 'Name should not contain special characters';
        valid = false;
      }
      else if(nameInputf.value.length < 3 ){
        nameInputf.classList.add('is-invalid');
        nameErrorf.textContent = 'Name must be at least 3 characters long';
        valid = false;
      }
      else if(nameInputf.value.charAt(0) !== nameInputf.value.charAt(0).toUpperCase()){
        nameInputf.classList.add('is-invalid');
        nameErrorf.textContent = 'Name must start with a capital letter';
        valid = false;
      }
      else {
        nameInputf.classList.remove('is-invalid');
        nameInputf.classList.add('is-valid');
        nameErrorf.textContent = '';
      }

      let nameInputl = form.lastName;
      let nameErrorl = document.getElementById('nameErrorl');
      if (!nameInputl.value.trim()) {
        nameInputl.classList.add('is-invalid');
        nameErrorl.textContent = 'Please enter your last name ';
        valid = false;
      } 
      else if(/\d/.test(nameInputl.value)){
        nameInputl.classList.add('is-invalid');
        nameErrorl.textContent = 'Name should not contain numbers';
        valid = false;
      }
      else if(/[!@#$%^&*().]/.test(nameInputl.value)){
        nameInputl.classList.add('is-invalid');
        nameErrorl.textContent = 'Name should not contain special characters';
        valid = false;
      }
      else if(nameInputl.value.length < 3 ){
        nameInputl.classList.add('is-invalid');
        nameErrorl.textContent = 'Name must be at least 3 characters long';
        valid = false;
      }
      else if(nameInputl.value.charAt(0) !== nameInputl.value.charAt(0).toUpperCase()){
        nameInputl.classList.add('is-invalid');
        nameErrorl.textContent = 'Name must start with a capital letter';
        valid = false;
      }
      else {
        nameInputl.classList.remove('is-invalid');
        nameInputl.classList.add('is-valid');
        nameErrorl.textContent = '';
      }

      // Name validation ends here

    // Mobile validation starts here
      let mobileInput1 = form.mobile1;
      let mobileError1 = document.querySelector('#mobile1 + .invalid-feedback');    
      let mobilePattern1 = /^[0-9]{10}$/;
      let firstDigitPattern1 = /^[6-9]/;
      if (!mobileInput1.value.match(mobilePattern1)) {
        mobileInput1.classList.add('is-invalid');
        mobileError1.textContent = 'Please enter a valid 10 digit mobile number';
        valid = false;
      }
      else if(mobileInput1.value.length !== 10){
        mobileInput1.classList.add('is-invalid');
        mobileError1.textContent = 'Mobile number must be 10 digits long';
        valid = false;
      }
      else if(!firstDigitPattern1.test(mobileInput1.value)){
        mobileInput1.classList.add('is-invalid');
        mobileError1.textContent = 'Number must start with 6, 7, or 8, 9';
        valid = false;
      }
      else {
        mobileInput1.classList.remove('is-invalid');
        mobileInput1.classList.add('is-valid');
        mobileError1.textContent = '';
      }

      // Mobile validation ends here

      // Email validation starts here
      let emailInput = form.email;
      let emailValue = emailInput.value.trim();
        let emailPattern = /^[^\s@]+@[a-zA-Z]+\.(com|in)$/;
        if (!emailPattern.test(emailValue)) {
          emailInput.classList.add('is-invalid');
          valid = false;
        } 
        else {
          emailInput.classList.remove('is-invalid');
          emailInput.classList.add('is-valid');
        }
      // Email validation ends here


          // Gender validation starts here
      let genderChecked = form.querySelector('input[name="gender"]:checked');
      let genderError = document.getElementById('genderError');
      if (!genderChecked) {
        genderError.style.display = 'block';
        valid = false;
      } else {
        genderError.style.display = 'none';
      }
        // Gender validation ends here

       

      // DOB validation starts here
      let dobInput = form.dob;
      let date =new Date(dobInput.value);
      // let today =new Date();
      let stdate = new Date("2007-01-01");
      let dobError = document.querySelector('#dob + .invalid-feedback');
      if(isNaN(date.getMonth())|| isNaN(date.getDate()) || isNaN(date.getFullYear())){
        dobInput.classList.add('is-invalid');
        dobError.textContent = 'Please enter a valid date';
        valid = false;
      }
      else if(date > stdate){
        dobInput.classList.add('is-invalid');
        dobError.textContent = 'You must be at least 18 years old';
        valid = false;

      }
       else {
        dobInput.classList.remove('is-invalid');
        dobInput.classList.add('is-valid');
        dobError.textContent = '';
      } 
      // DOB validation ends here

     // Pincode validation starts here
      let pincodeInput = form.pincode;
      let pincodeError = document.querySelector('#pincode + .invalid-feedback');

      let pincodePattern = /^[0-9]+$/;

      if (!pincodePattern.test(pincodeInput.value)) {
         pincodeInput.classList.add('is-invalid');
         pincodeError.textContent = "Please enter your pincode";
         valid = false;
      }
      else if (pincodeInput.value.length < 6 || pincodeInput.value.length > 6) {
         pincodeInput.classList.add('is-invalid');
         pincodeError.textContent = "Pincode must be 6 digits";
         valid = false;
      }
      else {
         pincodeInput.classList.remove('is-invalid');
         pincodeInput.classList.add('is-valid');
         pincodeError.textContent = "";
      }
      // Pincode validation ends here
      // Skills validation starts here
      let skillChecked = form.querySelectorAll('input[name="skill"]:checked');
      let skillError = document.getElementById('skillError');
      if (skillChecked.length === 0) {
        skillError.style.display = 'block';
        valid = false;
      } else {
        skillError.style.display = 'none';
      }
      // Skills validation ends here

      // Password validation starts here
      let passwordInput = form.password;
      let repasswordInput = form.repassword;
      let passwordError = document.getElementById('passwordError');
      let repasswordError = document.getElementById('repasswordError');
      if (!passwordInput.value) {
        passwordInput.classList.add('is-invalid');
        passwordError.textContent = 'Please enter your password';
        valid = false;
      }
      else if(passwordInput.value.length < 6 ){
        passwordInput.classList.add('is-invalid');
        passwordError.textContent = 'Password must be at least 6 characters long';
        valid = false;
      }
      else if(!/[A-Z]/.test(passwordInput.value)){
        passwordInput.classList.add('is-invalid');
        passwordError.textContent = 'Password must contain at least one uppercase letter';
        valid = false;
      }
      else if(!/[a-z]/.test(passwordInput.value)){
        passwordInput.classList.add('is-invalid');
        passwordError.textContent = 'Password must contain at least one lowercase letter';
        valid = false;
      }
      else if(!/[0-9]/.test(passwordInput.value)){
        passwordInput.classList.add('is-invalid');
        passwordError.textContent = 'Password must contain at least one digit';
        valid = false;
      }
      else if(!/[!@#$*]/.test(passwordInput.value)){
        passwordInput.classList.add('is-invalid');
        passwordError.textContent = 'Password must contain at least one special character';
        valid = false;
      } 
      
      else {
        passwordInput.classList.remove('is-invalid');
        passwordInput.classList.add('is-valid');
        passwordError.textContent = '';
      }
      if (!repasswordInput.value || repasswordInput.value !== passwordInput.value) {
        repasswordInput.classList.add('is-invalid');
        repasswordError.textContent = 'Passwords do not match';
        valid = false;
      } else {
        repasswordInput.classList.remove('is-invalid');
        repasswordInput.classList.add('is-valid');
        repasswordError.textContent = '';
      }
      // Password validation ends here

     
      
      if (!form.checkValidity()) {
        valid = false;
      }
      form.classList.add('was-validated');
      if (!valid) {
        event.preventDefault();
      } else {
        event.preventDefault();
        var modal = new bootstrap.Modal(document.getElementById('exampleModal'));
        modal.show();
      }
    });

    document.querySelectorAll('#customForm input, #customForm textarea, #customForm select').forEach(function(field){

     field.addEventListener("input", function(){

    if(field.checkValidity()){
      field.classList.remove("is-invalid");
      field.classList.add("is-valid");
    }
    else{
      field.classList.remove("is-valid");
       field.classList.add("is-invalid"); 
    }

    });
    });
    