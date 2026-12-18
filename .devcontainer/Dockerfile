FROM mcr.microsoft.com/devcontainers/javascript-node:24

# need to run update and install at the same time to prevent stale update layer
RUN apt-get update && apt-get install -y gdb clang-format openjdk-21-jdk maven

# ~/.config/gh is bind-mounted from the host; create its parent here so it is
# owned by node instead of root
RUN install -d -m 755 -o node -g node /home/node/.config
