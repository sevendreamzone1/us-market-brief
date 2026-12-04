# Git workflow

## Branches and commits

- `main`: reviewed, releasable commits.
- `development`: integration branch.
- `feature/<name>` and `fix/<name>`: branch from development.
- `hotfix/<name>`: branch from main for urgent production fixes.

Use focused commits such as `feat: add account settings`, `fix: enforce resource ownership`, or `docs: clarify setup`. Stage explicit intended paths, inspect the staged diff, and exclude local secrets.

## Feature workflow

With a configured remote and a clean working tree:

```powershell
git switch development
git pull --ff-only origin development
git switch -c feature/module-name
# Implement the requested module and run its checks.
git add <intended-paths>
git diff --cached
git commit -m "feat: describe the delivered behavior"
git push -u origin feature/module-name
```

Open a pull request to development with acceptance criteria and test evidence. Release reviewed changes through a pull request to main. External pushes and publication must be within the user's authorized scope.

## Remote setup checklist

Pending a chosen host and repository URL:

- Add origin and publish the local branches.
- Require pull requests and relevant passing CI checks for main and development.
- Require review where team size permits; restrict force pushes and deletion.
- Configure secrets through the host, never committed files.
- Review required checks after real application CI is added.

## Release tags

After checks pass on the intended main commit, use semantic versions: major for breaking changes, minor for compatible features, patch for compatible fixes.

```powershell
git tag -a v1.0.0 <reviewed-commit> -m "Release 1.0.0"
git push origin v1.0.0
```

Do not tag a starter as a production release. Avoid rewriting published release tags.

## Targeted cherry-pick

From a clean tree, update main, create a hotfix branch, and apply only the reviewed fix:

```powershell
git switch main
git pull --ff-only origin main
git switch -c hotfix/issue-name
git cherry-pick <fix-commit>
# Resolve conflicts, stage explicit resolved paths, then:
git cherry-pick --continue
# To abandon a conflicted cherry-pick instead:
# git cherry-pick --abort
```

Run applicable tests and open a pull request to main. Incorporate the fix into development as well. Use regular merges for feature integration; cherry-pick only when a targeted fix is appropriate.
