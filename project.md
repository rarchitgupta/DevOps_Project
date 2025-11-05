# DevOps Project

## PROPOSAL

The proposal will be structured to include the following items:

- Problem Statement ("The problem is **, this is important because \_**, our solution is \_\_\_\_")
- Use Case (a concrete example for how this DevOps is used)
- Pipeline Design (A figure with details about the DevOps pipeline you're looking to support)

Your project is required to include the following elements:

- GitHub Actions
- A linting step
- A testing step
- An Ansible playbook
- Branch Protections Rules
- A Release Branch Trigger
- Deployment in a container

Your continuous deployment pipeline may use this provided code as a deployment target:

[https://github.ncsu.edu/CSC-519/coffee-project](https://github.ncsu.edu/CSC-519/coffee-project)

### Problem Statement & Description

Remember, we are solving problems in the DevOps domain.
This does not include problems such as finding a parking spot, but it may include problems such as not wanting to wake up at 3am to restart a server that crashed.

What is the problem? _Why_ is it a problem?

This should be a good paragraph or two.

Your statement should address at least these points:

- What is the problem?
- Why does this problem matter? (Who cares or who is impacted?)

What does your pipeline do? Why is a pipeline a good solution for the problem?
Does your pipeline have interactions with users, or does it just in response to events?

This should be a good two paragraphs.

Finally, devise a _tagline_ for your pipeline, a simple phrase or "hook" that captures the entire essence of the pipeline and your project.

### Use Case

A use case is a way to describe a task that a user wants to perform and the required sequence of steps needed to accomplish that task. It also includes possible error states. For more information about use cases, [see slides](https://github.ncsu.edu/CSC-519/course/raw/main/slides/326_Requirements_F22.pdf).

Based on your design, describe a single use case that describes the primary functionality of your pipeline.

This is an example use case:

```
Use Case: PR to release branch triggers automated deployment of test suite.
1 Preconditions
   Deployment machine provisioned.
   Self-Hosted GitHub Actions system provisioned.
   A release branch exists.
2 Main Flow
   Developer will initiate the pipeline by initiating a PR to the release branch[S1]. PR has to be approved by the Release Engineer (assumed to be another user).[S2]. Tests runs. [S3]. Tests return results [S4]
3 Subflows
  [S1] User provides PR message and requests appropriate reviewers (including the Release Engineer).
  [S2] PR approved by Release Engineer.
  [S3] GitHub actions creates test environment and tests code.
4 Alternative Flows
  [E1] Compilation fails.
  [E2] Test suite failes.
```

You can think of this as a set of conversations/interactions you want to be able to support with your pipeline.

### Pipeline Design

- Create a diagram with supporting text that illustrates the components of your pipeline, the platform it is embedded in, third party services it may use, data storage it may require, etc.
- Describe the architecture components in text.
- Describe any constraints or guidelines that should be established in building software for your architecture.

This is the opportunity to really think through how you might build your system. Consider all the criteria listed here in your description. Generic architectures that do not properly reflect a solution will receive low scores.

### Submission

**UPDATED:**

Create a private team repository for your pipeline on github.ncsu.edu with a top-level folder, "coffee-project" that contains a copy of https://github.ncsu.edu/CSC-519/coffee-project. Add the teaching staff as collaborators. In your README.md, list all team members and their unity ids. Include all the deliverables in either in your README.md or the github `wiki` tab (but link to your wiki from your README.md if you do this). You may use submodules if you like, but it's optional. The reason for having a local copy of the `coffee-project` is because the requirements of the project call for a release branch trigger, and if you have the coffee-project locally then you can configure your github repo with branch protection rules, etc.

#### Deliverables

**Project Proposal:**

- Problem Statement (25%)
- Use Case (25%)
- Pipeline Design (50%)
