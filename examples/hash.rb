# GROKROUTER — Request fingerprint (Ruby)
require 'digest'
def fingerprint(task)
  Digest::SHA256.hexdigest(task)[0..12]
end
puts fingerprint("summarise contract")
