
// find new LOC total score based on each subcategory
function updateScores() {
	var new_loc_total = 0;

// Behavioral
	var e4a = document.getElementById("E4a").value;
	var e4c = document.getElementById("E4c").value;
	var e4d = document.getElementById("E4d").value;
	var e4e = document.getElementById("E4e").value;
	var e4f = document.getElementById("E4f").value;
	var j4g = document.getElementById("J4g").value;
	var j4h = document.getElementById("J4h").value;
	var j4i = document.getElementById("J4i").value;
	var n8 = document.getElementById("N8").value;

	var new_loc_behavioral = 0;

	if (n8 == 1 ||
		e4a == 1 || 
		e4c == 1 || 
		e4d == 1 || 
		e4e == 1 || 
		e4f == 1 || 
		j4g == 1 || 
		j4h == 1 || 
		j4i == 1) {

			new_loc_behavioral = 3;
	}

	if ((n8 == 2 || n8 == 3) ||
		(e4a == 2 || e4a == 3) || 
		(e4c == 2 || e4c == 3) ||
		(e4d == 2 || e4d == 3) ||
		(e4e == 2 || e4e == 3) ||
		(e4f == 2 || e4f == 3) || 
		(j4g == 2 || j4g == 3 || j4g == 4) || 
		(j4h == 2 || j4h == 3 || j4h == 4) || 
		(j4i == 2 || j4i == 3 || j4i == 4) ) {
		
		new_loc_behavioral = 6;
	}

	if ((n8 == 2 || n8 == 3) &&
		((e4a == 3) || 
		 (e4c == 3) ||
		 (e4d == 3) ||
		 (e4e == 3) ||
		 (e4f == 3) || 
		 (j4g == 3 || j4g == 4) || 
		 (j4h == 3 || j4h == 4) || 
		 (j4i == 3 || j4i == 4)) ) {

		new_loc_behavioral = 9;
	}

	document.getElementById("loc_behavioral").innerHTML = new_loc_behavioral;
	new_loc_total += new_loc_behavioral;

// Cognition 
	var c1 = document.getElementById("C1").value;
	var c2a = document.getElementById("C2a").value;
	var c2b = document.getElementById("C2b").value;
	var c2c = document.getElementById("C2c").value;
	var c3c = document.getElementById("C3c").value;
	var d1 = document.getElementById("D1").value;
	var d2 = document.getElementById("D2").value;

	new_loc_cognition = 0;

	if ((c1 == 1 || c1 == 2) && 
		(c2a == 1 || 
		 c2b == 1 || 
		 c2c == 1 || 
		 (c3c == 1 || c3c == 2) ||
		 (d1 == 2 || d1 == 3 || d1 == 4) || 
		 (d2 == 2 || d2 == 3 || d2 == 4)) ) {

			new_loc_cognition = 3;
	}

	if (c1 == 3 && 
		(c2a == 1 || 
		 c2b == 1 || 
		 c2c == 1 || 
		 (c3c == 1 || c3c == 2) ||
		 (d1 == 2 || d1 == 3) || 
		 (d2 == 2 || d2 == 3))) {

			new_loc_cognition = 6;
	}

	if ((c1 == 3 && (d1 == 4 || d2 == 4)) || c1 == 4) {

		new_loc_cognition = 9;
	}

	if (c1 == 5) {
		new_loc_cognition = 18;
		document.getElementById("loc_cognition_trigger").innerHTML = "*TRIGGER";
	}
	else {
		document.getElementById("loc_cognition_trigger").innerHTML = "";
	}

	document.getElementById("loc_cognition").innerHTML = new_loc_cognition;
	new_loc_total += new_loc_cognition; 

// Mobility 
	var g5g = document.getElementById("G5g").value;
	var g5j = document.getElementById("G5j").value;
	var g1a = document.getElementById("G1a").value;

	var new_loc_mobility = 0;

	if ((g5g == 3 || g5g == 4) ||
		(g5j == 3 || g5j == 4)) {
		new_loc_mobility = 3;
	}

	if (g5g == 5 || (g5j == 5 || g5j == 6)) {
		new_loc_mobility = 6;
	}

	if (g1a == 1 || g5g == 6) {
		new_loc_mobility = 18;
		document.getElementById("loc_mobility_trigger").innerHTML = "*TRIGGER";
	}
	else {
		document.getElementById("loc_mobility_trigger").innerHTML = "";
	}
	
	// display new LOC for subcategory and update total
	document.getElementById("loc_mobility").innerHTML = new_loc_mobility;
	new_loc_total += new_loc_mobility;
	
// Eating
	var g5k = document.getElementById("G5k").value;
	var k2e = document.getElementById("K2e").value;

	var new_loc_eating = 0;

	// rules
	if ((g5k == 1 || g5k == 2 || g5k == 3) || 
		(k2e == 1)) {
		new_loc_eating = 3; 
	}

	if (g5k == 4) {
		new_loc_eating = 6;
	}

	if (g5k == 5) {
		new_loc_eating = 9;
	}

	if (g5k == 6) {
		new_loc_eating = 18;
		document.getElementById("loc_eating_trigger").innerHTML = "*TRIGGER";
	}
	else {
		document.getElementById("loc_eating_trigger").innerHTML = "";
	}
	
	// display new LOC for subcategory and update total
	document.getElementById("loc_eating").innerHTML = new_loc_eating;
	new_loc_total += new_loc_eating;

// Toileting
	var g5h = document.getElementById("G5h").value;
	var g5i = document.getElementById("G5i").value;

	var new_loc_toileting = 0;

	if ((g5h == 3 || g5h == 4) || 
		(g5i == 3 || g5i == 4)) {
		new_loc_toileting = 3;
	}

	if (g5h == 5 || g5i == 5) {
		new_loc_toileting = 6;
	}

	if (g5h == 6 || g5i == 6) {
		new_loc_toileting = 9;
	}

	// display new LOC for subcategory and update total
	document.getElementById("loc_toileting").innerHTML = new_loc_toileting;
	new_loc_total += new_loc_toileting; 

// Bathing
	var g5a = document.getElementById("G5a").value;
	var g5b = document.getElementById("G5b").value;

	var new_loc_bathing = 0;

	if ((g5a == 3 || g5a == 4) || 
		(g5b == 3 || g5b == 4)){
		new_loc_bathing = 3;
	}
	
	if ((g5a == 5 || g5a == 6) ||
		(g5b == 5 || g5b == 6)){
		new_loc_bathing = 6;
	}

	// display new LOC for subcategory and update total
	document.getElementById("loc_bathing").innerHTML = new_loc_bathing;
	new_loc_total += new_loc_bathing;

// Dressing
	var g5c = document.getElementById("G5c").value;
	var g5d = document.getElementById("G5d").value;
	var g5e = document.getElementById("G5e").value;

	var new_loc_dressing = 0;

	if ((g5c == 3 || g5c == 4) ||
		(g5d == 3 || g5d == 4) ||
		(g5e == 3 || g5e == 4)) {
		new_loc_dressing = 3;
	}

	if ((g5c == 5 || g5c == 6) ||
		(g5d == 5 || g5d == 6) ||
		(g5e == 5 || g5e == 6)) {
		new_loc_dressing = 6;
	}

	// display new LOC for subcategory and update total
	document.getElementById("loc_dressing").innerHTML = new_loc_dressing;
	new_loc_total += new_loc_dressing;

// Rehabilitation 
	var n3ea = document.getElementById("N3ea").value;
	var n3fa = document.getElementById("N3fa").value;
	var n3ga = document.getElementById("N3ga").value;
	var n3ia = document.getElementById("N3ia").value;

	var new_loc_rehabilitation = 0;

	if (n3ea == 1 || n3fa == 1 || n3ga == 1 || n3ia == 1) {
		new_loc_rehabilitation = 3;
	}

	if ((n3ea == 2 || n3ea == 3) ||
		(n3fa == 2 || n3fa == 3) ||
		(n3ga == 2 || n3ga == 3) ||
		(n3ia == 2 || n3ia == 3)) {
		new_loc_rehabilitation = 6;
	}

	if ((n3ea == 4 || n3ea == 5 || n3ea == 6 || n3ea == 7) ||
		(n3fa == 4 || n3fa == 5 || n3fa == 6 || n3fa == 7) ||
		(n3ga == 4 || n3ga == 5 || n3ga == 6 || n3ga == 7) ||
		(n3ia == 4 || n3ia == 5 || n3ia == 6 || n3ia == 7)) {
		new_loc_rehabilitation = 9;
	}

	// display new LOC for subcategory and update total
	document.getElementById("loc_rehabilitation").innerHTML = new_loc_rehabilitation;
	new_loc_total += new_loc_rehabilitation;

// Treatments 
	var h2 = document.getElementById("H2").value;
	var h4 = document.getElementById("H4").value;
	var k3 = document.getElementById("K3").value;
	var l1 = document.getElementById("L1").value;
	var l3 = document.getElementById("L3").value;
	var l4 = document.getElementById("L4").value;
	var l5 = document.getElementById("L5").value;
	var n2f = document.getElementById("N2f").value;
	var n2g = document.getElementById("N2g").value;
	var n2i = document.getElementById("N2i").value;
	var n2j = document.getElementById("N2j").value;

	var new_loc_treatments = 0;

	if ((h2 == 1 || h2 == 2 || h2 == 3 || h2 == 4) || 
		(h4 == 1) ||
		(k3 == 5 || k3 == 6 || k3 == 7 || k3 == 8) ||
		(n2f == 1 || n2f == 2 || n2f == 3 || n2f == 4) ||
	    (n2g == 1 || n2g == 2 || n2g == 3 || n2g == 4) ||
		(n2i == 1 || n2i == 2 || n2i == 3 || n2i == 4) ||
		((n2j == 1 || n2j == 2 || n2j == 3 || n2j == 4) && 
		 	((l1 == 2 || l1 == 3 || l1 == 4 || l1 == 5 || l1 == 6) ||
		    l3 == 1 || l4 == 1 || l5 == 1))) {
		new_loc_treatments = 6;
	}

	// display new LOC for subcategory and update total
	document.getElementById("loc_treatments").innerHTML = new_loc_treatments;
	new_loc_total += new_loc_treatments;

// Medications
	var g4d = document.getElementById("G4d").value;

	var new_loc_medications = 0;

	if (g4d == 1 || g4d == 2 || g4d == 3 || g4d == 4) {
		new_loc_medications = 3;
	}
	
	if (g4d == 5 || g4d == 6) {
		new_loc_medications = 6;
	}	

	// display new LOC for subcategory and update total
	document.getElementById("loc_medications").innerHTML = new_loc_medications;
	new_loc_total += new_loc_medications;

// Meal prep
	var g4a = document.getElementById("G4a").value;

	var new_loc_mealprep = 0;

	if (g4a == 3 || g4a == 4) {
		new_loc_mealprep = 3;
	}	

	if (g4a == 5 || g4a == 6) {
		new_loc_mealprep = 6; 
	}

	// display new LOC for subcategory and update total
	document.getElementById("loc_mealprep").innerHTML = new_loc_mealprep;
	new_loc_total += new_loc_mealprep;

// Safety pt 1
	var d4 = document.getElementById("D4").value;
	var j1a = document.getElementById("J1a").value;
	var j1b = document.getElementById("J1b").value;
	var j4a = document.getElementById("J4a").value;
	var j4b = document.getElementById("J4b").value;
	var j4c = document.getElementById("J4c").value;
	var j4d = document.getElementById("J4d").value;

	var a3 = document.getElementById("A3").value;
	var a9 = document.getElementById("A9").value;
	var b5a = document.getElementById("B5a").value;
	var b5b = document.getElementById("B5b").value;
	var b5c = document.getElementById("B5c").value;
	var b5d = document.getElementById("B5d").value;
	var b5e = document.getElementById("B5e").value;

	// extracting the numbers from the input string so that I can convert to UTC lol
	var a3_year = Number(a3.substr(0, 4));
	var a3_month = Number(a3.substr(5, 2));
	var a3_day = Number(a3.substr(8, 2));

	var a3_date = new Date(Date.UTC(a3_year, (a3_month-1), (a3_day+1)));

	// extracting the numbers from the input string so that I can convert to UTC
	var a9_year = Number(a9.substr(0, 4));
	var a9_month = Number(a9.substr(5, 2));
	var a9_day = Number(a9.substr(8, 2));

	var a9_date = new Date(Date.UTC(a9_year, (a9_month-1), (a9_day+1)));

	var age = 0;

	var valid_date_1 = true;
	var valid_date_2 = true; 

	// make sure the dates are valid
	if (isNaN(a3_date) || a3_year < 1900 || a3_year > (new Date).getFullYear() || a3_month < 1 || a3_month > 12 || a3_day < 1 || a3_day > 31) {
		document.getElementById("birthdate").innerHTML = "<i>Invalid birthdate entered. Please try again in format YYYY-MM-DD.</i>";
		valid_date_1 = false;
	}
	if (isNaN(a9_date) || a9_year < 1900 || a9_month < 1 || a9_month > 12 || a9_day < 1 || a9_day > 31) {
		document.getElementById("assessdate").innerHTML = "<i>Invalid assessment date entered. Please try again in format YYYY-MM-DD.</i>";
		valid_date_2 = false;
	}

	if (valid_date_1 && valid_date_2) {
		document.getElementById("birthdate").innerHTML = "You entered: " + a3_date.toDateString().substr(3) + ". <i>If that's wrong, check that you entered the correct date in YYYY-MM-DD format.</i>";
		document.getElementById("assessdate").innerHTML = "You entered: " + a9_date.toDateString().substr(3) + ". <i>If that's wrong, check that you entered the correct date in YYYY-MM-DD format.</i>";

		// convert each Date object to milliseconds and divide to convert to years, then round down (truncate) to get age at time of assessment
		age = Math.trunc((a9_date.valueOf() - a3_date.valueOf()) / 31557600000);
		document.getElementById("age").innerHTML = age;
	}
	else {
		document.getElementById("age").innerHTML = "<i>Invalid date(s), can't compute age.</i>";
	}


	var new_loc_safety1 = 0;
	var new_loc_safety2 = 0;

	if (d4 == 3 || 
		(j1a == 1 || j1a == 2) ||
		(j4a == 2 || j4a == 3 || j4a == 4) ||
		(j4b == 2 || j4b == 3 || j4b == 4) ||
		(j4c == 2 || j4c == 3 || j4c == 4) ||
		(j4d == 2 || j4d == 3 || j4d == 4)) {
		new_loc_safety1 = 3; 
	}

	// The state's algorithm as written is not clear on whether it's supposed to be
	// (A OR B) AND C, or A OR (B AND C). I am interpretting it as A OR (B AND C). 
	// The distinction would be if someone with no vision (D4=4) also needs to have
	// J3a/b/c/d in the 2-3 range to get points (first situation), or if no vision 
	// alone is enough for 6, but the Falls (J1) requires the extra problem frequency 
	// variable to get 6 points (second situation, and how I am coding it). 
	if (d4 == 4 || 
		((j1a == 1 || j1a == 2 || j1b == 1 || j1b == 2) && 
		 	((j4a == 2 || j4a == 3 || j4a == 4) ||
			 (j4b == 2 || j4b == 3 || j4b == 4) ||
			 (j4c == 2 || j4c == 3 || j4c == 4) ||
			 (j4d == 2 || j4d == 3 || j4d == 4)))) {
		new_loc_safety1 = 6;
	}

	// display new LOC for subcategory part 1
	document.getElementById("loc_safety1").innerHTML = new_loc_safety1;

// Safety pt 2	
	if (new_loc_safety1 == 0 && 
	   (age >= 75 || b5a == 1 || b5b == 1 || b5c == 1 || b5d == 1 || b5e == 1)) {
		new_loc_safety2 = 3; 
	}

	if (new_loc_safety1 == 0 && 
	   (age >= 75 && (b5a == 1 || b5b == 1 || b5c == 1 || b5d == 1 || b5e == 1))) {
		new_loc_safety2 = 6; 
	}

	if (new_loc_safety1 == 3 && 
	   (age >= 75 || (b5a == 1 || b5b == 1 || b5c == 1 || b5d == 1 || b5e == 1))) {
		new_loc_safety2 = 6; 
	}

	if (new_loc_safety1 == 6 && 
	   (b5a == 1 || b5b == 1 || b5c == 1 || b5d == 1 || b5e == 1)) {
		new_loc_safety2 = 9; 
	}

	if (new_loc_safety1 == 3 && 
	   (age >= 75 && (b5a == 1 || b5b == 1 || b5c == 1 || b5d == 1 || b5e == 1))) {
		new_loc_safety2 = 18; // trigger
	}

	if (new_loc_safety1 == 6 && age >= 75) {
		new_loc_safety2 = 18; // trigger 
	}
	
	// display new LOC for subcategory
	document.getElementById("loc_safety2").innerHTML = new_loc_safety2;

	// determine whether to display trigger
	if (new_loc_safety2 == 18) {
		document.getElementById("loc_safety_trigger").innerHTML = "*TRIGGER";
	}
	else {
		document.getElementById("loc_safety_trigger").innerHTML = "";
	}

	// fill in the final safety score based on whether they get points in part 2
	if (new_loc_safety2 == 0){
		document.getElementById("loc_safety").innerHTML = new_loc_safety1;
		new_loc_total += new_loc_safety1;
	}
	else {
		document.getElementById("loc_safety").innerHTML = new_loc_safety2;
		new_loc_total += new_loc_safety2;
	}

	 
	// Display new total score
	document.getElementById("new_loc_total").innerHTML = new_loc_total;
	
}

// takes user uploaded csv file and will run the preceeding functions on all rows 
// returns a table of elements that can be copied and pasted back into the spreadsheet
function BatchProcess() {
	// TODO
}
