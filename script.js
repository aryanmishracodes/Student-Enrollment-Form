const connToken = "90935143|-31949241267539351|90903781";
const dbName = "SCHOOL-DB";
const relName = "STUDENT-TABLE";
const jpdbBaseUrl = "http://api.login2explore.com:5577";

var saveRecNo = "";

function enableFields() {
    $("#fullName").prop("disabled", false);
    $("#studentClass").prop("disabled", false);
    $("#birthDate").prop("disabled", false);
    $("#address").prop("disabled", false);
    $("#enrollmentDate").prop("disabled", false);
}

function disableFields() {
    $("#fullName").prop("disabled", true);
    $("#studentClass").prop("disabled", true);
    $("#birthDate").prop("disabled", true);
    $("#address").prop("disabled", true);
    $("#enrollmentDate").prop("disabled", true);
}

function resetForm() {
    $("#rollNo").val("");
    $("#fullName").val("");
    $("#studentClass").val("");
    $("#birthDate").val("");
    $("#address").val("");
    $("#enrollmentDate").val("");

    disableFields();

    $("#saveBtn").prop("disabled", true);
    $("#updateBtn").prop("disabled", true);
    $("#resetBtn").prop("disabled", true);

    $("#rollNo").prop("disabled", false);
    saveRecNo = "";
    $("#rollNo").focus();
}

function checkRollNo() {
    let rollNo = $("#rollNo").val().trim();

    if (rollNo === "") {
        return;
    }

    let jsonObj = {
        "Roll-No": rollNo
    };

    let req = createGET_BY_KEYRequest(
        connToken,
        dbName,
        relName,
        JSON.stringify(jsonObj)
    );

    jQuery.ajaxSetup({ async: false });

    // GET_BY_KEY is a retrieval (IRL) command, so use /api/irl endpoint
    let result = executeCommandAtGivenBaseUrl(
        req,
        jpdbBaseUrl,
        "/api/irl"
    );

    jQuery.ajaxSetup({ async: true });

    let data = result;

    console.log(data);

    if (data.status === 400) {
        // Roll No does not exist (Case 1)
        enableFields();

        $("#saveBtn").prop("disabled", false);
        $("#updateBtn").prop("disabled", true);
        $("#resetBtn").prop("disabled", false);

        $("#fullName").focus();
    } else if (data.status === 200) {
        // Roll No already exists (Case 2)
        let resData = JSON.parse(data.data);
        let record = resData.record;
        saveRecNo = resData.rec_no;

        $("#fullName").val(record["Full-Name"]);
        $("#studentClass").val(record["Class"]);
        $("#birthDate").val(record["Birth-Date"]);
        $("#address").val(record["Address"]);
        $("#enrollmentDate").val(record["Enrollment-Date"]);

        // Disable Roll No input
        $("#rollNo").prop("disabled", true);

        // Allow editing of all other fields
        enableFields();

        $("#saveBtn").prop("disabled", true);
        $("#updateBtn").prop("disabled", false);
        $("#resetBtn").prop("disabled", false);

        $("#fullName").focus();
    }
}

function getFormData() {
    let rollNo = $("#rollNo").val().trim();
    let fullName = $("#fullName").val().trim();
    let studentClass = $("#studentClass").val().trim();
    let birthDate = $("#birthDate").val().trim();
    let address = $("#address").val().trim();
    let enrollmentDate = $("#enrollmentDate").val().trim();

    if (rollNo === "") {
        alert("Roll No is required");
        $("#rollNo").focus();
        return "";
    }
    if (fullName === "") {
        alert("Full Name is required");
        $("#fullName").focus();
        return "";
    }
    if (studentClass === "") {
        alert("Class is required");
        $("#studentClass").focus();
        return "";
    }
    if (birthDate === "") {
        alert("Birth Date is required");
        $("#birthDate").focus();
        return "";
    }
    if (address === "") {
        alert("Address is required");
        $("#address").focus();
        return "";
    }
    if (enrollmentDate === "") {
        alert("Enrollment Date is required");
        $("#enrollmentDate").focus();
        return "";
    }

    let jsonObj = {
        "Roll-No": rollNo,
        "Full-Name": fullName,
        "Class": studentClass,
        "Birth-Date": birthDate,
        "Address": address,
        "Enrollment-Date": enrollmentDate
    };
    return JSON.stringify(jsonObj);
}

function saveData() {
    let jsonStr = getFormData();
    if (jsonStr === "") {
        return;
    }

    let req = createPUTRequest(
        connToken,
        jsonStr,
        dbName,
        relName
    );

    jQuery.ajaxSetup({ async: false });
    let result = executeCommandAtGivenBaseUrl(
        req,
        jpdbBaseUrl,
        "/api/iml"
    );
    jQuery.ajaxSetup({ async: true });

    console.log(result);
    alert("Record Saved Successfully!");
    resetForm();
}

function updateData() {
    let jsonStr = getFormData();
    if (jsonStr === "") {
        return;
    }

    if (!saveRecNo) {
        alert("No record loaded to update!");
        return;
    }

    let req = createUPDATERecordRequest(
        connToken,
        jsonStr,
        dbName,
        relName,
        saveRecNo
    );

    jQuery.ajaxSetup({ async: false });
    let result = executeCommandAtGivenBaseUrl(
        req,
        jpdbBaseUrl,
        "/api/iml"
    );
    jQuery.ajaxSetup({ async: true });

    console.log(result);
    alert("Record Updated Successfully!");
    resetForm();
}

$(document).ready(function () {
    resetForm();

    $("#rollNo").on("change", function () {
        checkRollNo();
    });

    $("#saveBtn").on("click", function () {
        saveData();
    });

    $("#updateBtn").on("click", function () {
        updateData();
    });

    $("#resetBtn").on("click", function () {
        resetForm();
    });
});