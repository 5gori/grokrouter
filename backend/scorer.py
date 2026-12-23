"""
GROKROUTER — Simple scoring example (Python)
"""
def score(cost, latency, privacy, energy, priority="balanced"):
    if priority == "cost":
        return (2 - cost) * 40
    if priority == "speed":
        return (300 - latency) / 2
    if priority == "privacy":
        return privacy * 1.2
    return (2 - cost) * 20 + (300 - latency) / 5 + privacy * 0.3

print(score(0.8, 180, 70, 65, "speed"))
