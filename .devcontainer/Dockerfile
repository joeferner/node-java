FROM mcr.microsoft.com/devcontainers/javascript-node:24

# need to run update and install at the same time to prevent stale update layer
RUN apt-get update && apt-get install -y gdb clang-format openjdk-21-jdk maven

# create the Claude Code config directory so the volume mounted there is owned by node instead of root
RUN install -d -m 700 -o node -g node /home/node/.claude

# same for the GitHub CLI config directory, so "gh auth login" survives rebuilds
# (.config is listed too because install would otherwise create it owned by root)
RUN install -d -m 755 -o node -g node /home/node/.config \
  && install -d -m 700 -o node -g node /home/node/.config/gh
