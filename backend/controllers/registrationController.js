
const db = require("../config/db");

// GET all registrations
exports.getAll = (req, res) => {
    db.query(
        "SELECT * FROM registrations ORDER BY id DESC",
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ message: err.message });
            }

            res.json(result);
        }
    );
};

// ADD registration
exports.create = (req, res) => {
    console.log("Received:", req.body);

    const {
        student_id,
        student_name,
        course_code,
        course_name,
        semester
    } = req.body;

    if (!student_id || !student_name || !course_code || !course_name || !semester) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = `
        INSERT INTO registrations
        (student_id, student_name, course_code, course_name, semester)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [student_id, student_name, course_code, course_name, semester],
        (err, result) => {
            if (err) {
                console.log("INSERT ERROR:", err);
                return res.status(500).json({
                    message: err.message
                });
            }

            res.status(201).json({
                message: "Registration added successfully",
                id: result.insertId
            });
        }
    );
};

// UPDATE registration
exports.update = (req, res) => {
    const {
        student_id,
        student_name,
        course_code,
        course_name,
        semester
    } = req.body;

    const sql = `
        UPDATE registrations
        SET student_id=?, student_name=?, course_code=?,
            course_name=?, semester=?
        WHERE id=?
    `;

    db.query(
        sql,
        [student_id, student_name, course_code, course_name, semester, req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Registration not found" });
            }

            res.json({ message: "Registration updated successfully" });
        }
    );
};

// DELETE registration
exports.remove = (req, res) => {
    db.query(
        "DELETE FROM registrations WHERE id=?",
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Registration not found" });
            }

            res.json({ message: "Registration deleted successfully" });
        }
    );
};

// SEARCH by Student ID
exports.search = (req, res) => {
    db.query(
        "SELECT * FROM registrations WHERE student_id=?",
        [req.params.studentId],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            res.json(result);
        }
    );
};
