a) What app we are making: voting application

b) What ??? : A functionality where user can give vote to the given set of candidates.

Models?
Routes?

c) Voting app functionality:

1. user sign in/ sign up

2. See the list of candidate

3. Vote one of the candidate

4. there is a route which shows the list of candidates and their live 
   vote counts sorted by their vote count.

5. user data must contain their one unique government id proof named: 
   Aadhar card number.

6. Admin: there should be one admin who can only maintain the table of 
          candidates and he can't able to vote at all.

7. user can change their password

8. user can login only with aadhar card number and password.

9. Admin can't vote at all.

===========================================================================================

Routes:
-------

User Authentication:
--------------------

1. /signup: POST - Create a new user account
2. /login : POST - Log in to an existing account. [ Aadhar card number + password ]

Voting:
-------

1. /candidates:       GET  - Get the list of candidates.
2. /vote/:candidates: POST - Vote for a specific candidate.

Vote Counts:
------------

1. /vote/counts: GET - Get the list of candidates sorted by
                       their vote counts.
User Profile:
-------------

1. /profile          : GET - Get the user's profile information.
2. /profile/password : PUT - Change the user's password

Admin Candidate Management:
---------------------------

1. /candidates              : POST   - Create a new candidate.
2. /candidates/:candidateId : PUT    - Update an existing candidate.
3. /candidates/:candidateId : DELETE - Delete a candidate from the list.

===========================================================================================

Models:
-------

Flow Diagram:  It is available in '13_Project_Voting_App' folder naming is 
-------------  'voting_app_flow_diag.png'.

