// File: script.js
// GUI Assignment: Adding jquery, tabs, and sliders to the multiplication table
// Aidan Javidpour, Aidan_Javidpour@student.uml.edu
// Copyright (c) 2025 by Aidan. All rights reserved. May be freely copied or
// excerpted for educational purposes with credit to the author.
// updated by AJ on November 27, 2025 at 10:00 PM

$(document).ready(function () {

  // Validator for min <= max
  $.validator.addMethod("lessThanOrEqual", function (value, element, param) {
    let target = $(param);
    if (this.settings.onfocusout) {
      target.off(".validate-lessThanOrEqual").on("blur.validate-lessThanOrEqual", function () {
        $(element).valid();
      });
    }
    return Number(value) <= Number(target.val());
  }, "Must be less than or equal to the maximum.");

  // Initialize Validation
  $("#tableForm").validate({
    rules: {
      multMin: {
        required: true,
        number: true,
        min: -50,
        max: 50,
        lessThanOrEqual: "#multMax"
      },
      multMax: {
        required: true,
        number: true,
        min: -50,
        max: 50
      },
      multiMin: {
        required: true,
        number: true,
        min: -50,
        max: 50,
        lessThanOrEqual: "#multiMax"
      },
      multiMax: {
        required: true,
        number: true,
        min: -50,
        max: 50
      }
    },
    messages: {
      multMin: {
        required: "Please enter a minimum multiplier.",
        lessThanOrEqual: "Must be ≤ multiplier maximum."
      },
      multMax: {
        required: "Please enter a maximum multiplier."
      },
      multiMin: {
        required: "Please enter a minimum multiplicand.",
        lessThanOrEqual: "Must be ≤ multiplicand maximum."
      },
      multiMax: {
        required: "Please enter a maximum multiplicand."
      }
    },
    errorClass: "text-danger",
    errorElement: "div",
    highlight: function (element) {
      $(element).addClass("is-invalid");
    },
    unhighlight: function (element) {
      $(element).removeClass("is-invalid");
    },

    // Build table if validated
    submitHandler: function (form) {
      generateTable();
    }
  });

    function generateTable() {

        const tbody = document.getElementById('tableBody');
        const rowMin = parseInt($('#multMin').val());
        const rowMax = parseInt($('#multMax').val());
        const colMin = parseInt($('#multiMin').val());
        const colMax = parseInt($('#multiMax').val());

        // Reset table
        tbody.replaceChildren();

        // Create multiplier and multiplicand headers
        let headerRow = tbody.insertRow();
        let cornerCell = document.createElement("th");
        cornerCell.textContent = "*";
        headerRow.appendChild(cornerCell);

        for (let i = rowMin; i <= rowMax; i++) {
            let th = document.createElement("th");
            th.textContent = i;
            th.classList.add("table-primary");
            headerRow.appendChild(th);
        }

        // Build table rows
        for (let j = colMin; j <= colMax; j++) {
            let row = tbody.insertRow();
            let headerCell = document.createElement("th");
            headerCell.textContent = j;
            headerCell.classList.add("table-primary");
            row.appendChild(headerCell);

            for (let i = rowMin; i <= rowMax; i++) {
                let cell = row.insertCell();
                cell.textContent = i * j;
            }
        }
    }
});
