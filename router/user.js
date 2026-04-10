// const express = require("express")
// const {
//     handleGetAllUser,
//     handleGetUserById,
//     handleUpdateUserById,
//     handleDeleteUserById,
//     handleCreateNewUser,
// }  = require('../controllers/user')

// const router = express.Router();


// // rest api

// router
// .route("/")
// .get(handleGetAllUser)
// .post(handleCreateNewUser)

// router
// .route("./id")
// .get(handleGetUserById)
// .patch(handleUpdateUserById)
// .delete(handleDeleteUserById)


// module.exports = router;

const express = require("express");
const {
    handleGetAllUsers ,
    handleGetUserById ,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser,
  } = require('../controllers/user')

const router = express.Router();


//REST Api

router
.route('/')
.get(handleGetAllUsers)
.post(handleCreateNewUser);


router.
    route('/:id')
    .get(handleGetUserById)
    .patch(handleUpdateUserById)
    .delete(handleDeleteUserById);




module.exports = router;