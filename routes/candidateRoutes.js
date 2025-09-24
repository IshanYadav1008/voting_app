const express = require ('express');
const router  = express.Router();

const Candidate = require('./../models/candidate');
const User = require('./../models/user');
const {jwtAuthMiddleware, generateToken} = require('./../jwt');

const checkAdminRole = async (userID) => {
    try{
        const user = await User.findById(userID);
        if(user && user.role === 'admin'){
            return true;
        }   
    }
    catch(err){
        return false;
    }
}

// POST route to add a candidate
router.post('/', jwtAuthMiddleware, async (req, res) => {
    try{
        if(! await checkAdminRole(req.user.id))
            return res.status(403).json({ message: 'user does not have admin role' });
            
        const data = req.body // Assuming the request body contains the candidate data.

        // Create a new candidate document using the Mongoose model.
        const newCandidate = new Candidate(data);

        // Save the new candidate to the database
        const response = await newCandidate.save();
        console.log('data saved');
        res.status(200).json({response: response});
    }
    catch(err) {
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
})

// Updating the Candidate by id.
router.put('/:candidateID', jwtAuthMiddleware, async (req, res) => {

    try{

        if(!checkAdminRole(req.user.id)){
            return res.status(403).json({ message: 'user does not have admin role' });
        }

        const candidateID         = req.params.candidateID; // Extract the id from the 
                                                            // URL paramater.

        const updateCandidateData = req.body;               // Update data for the person.

        const response = await Candidate.findByIdAndUpdate(candidateID, updateCandidateData, {

            new: true,          // Return the updated document
            runValidators: true // Run Mongoose validdations

        })

        if (!response) {
            return res.status(404).json({ error: 'Candidate not found' })
        }

        console.log('candidate data updated');
        res.status(200).json(response);
    }
    catch(err){

        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
})

// Deleting the Candidate by id.
router.delete('/:candidateID', jwtAuthMiddleware, async (req, res) => {

    try{

        if(!checkAdminRole(req.user.id)){
            return res.status(403).json({ message: 'user does not have admin role' });
        }

        const candidateID         = req.params.candidateID; // Extract the id from the 
                                                            // URL paramater.

        const response = await Candidate.findByIdAndDelete(candidateID);

        if (!response) {
            return res.status(404).json({ error: 'Candidate not found' })
        }

        console.log('candidate deleted');
        res.status(200).json(response);
    }
    catch(err){

        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
})

// Let's start voting
router.post('/vote/:candidateID', jwtAuthMiddleware, async (req, res) => {

    // Admin cannot vote
    // user can only vote once

    candidateId = req.params.candidateID;
    userId      = req.user.id

    try{
        // Find the Candidate document with the specified candidateId
        const candidate = await Candidate.findById(candidateId);
        if(!candidate){
            return res.status(404).json({ message: 'Candidate not found' });
        }

        const user = await User.findById(userId);
        if(!user){
            return res.status(404).json({ message: 'User not found' });   
        }

        if(user.isVoted){
            res.status(400).json({ message: 'You have already Voted' }); 
        }

        if(user.role === 'admin'){
            res.status(403).json({ message: 'Admin cannot gives the vote' }); 
        }

        // Update the Candidate document to record the vote
        candidate.votes.push({ user: userId });
        candidate.voteCount++;
        await candidate.save();

        // Update the user document
        user.isVoted = true;
        await user.save();

        res.status(200).json({ message: 'Vote recorded successfully' });

    }

    catch(err){

        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
});

// Vote Count
router.get('/vote/count', async (req, res) => {
    try{
        // Find all candidates and sort them by voteCount in descending order
        const candidate = await Candidate.find().sort({voteCount: 'desc'});

        // Map the candidate to only return their name and voteCount
        const voteRecord = candidate.map((data) => {
            return {
                party: data.party,
                count: data.voteCount
            }
        });

        return res.status(200).json(voteRecord);

    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
})

// Sorted Candidate List Route (by voteCount descending order)
router.get('/candidate_list', async (req, res) => {
    try {
        // Get all candidates and sort by voteCount (highest votes first)
        const candidates = await Candidate.find().sort({ voteCount: -1 });

        if (!candidates || candidates.length === 0) {
            return res.status(404).json({ message: "No candidates found" });
        }

        res.status(200).json(candidates);
    } 
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;
