// GROKROUTER — Score function (Rust)
fn score(cost: f64, latency: i32, priority: &str) -> f64 {
    match priority {
        "cost" => (2.0 - cost) * 40.0,
        "speed" => (400.0 - latency as f64) / 2.0,
        _ => (2.0 - cost) * 20.0,
    }
}

fn main() {
    println!("{:.1}", score(0.8, 180, "speed"));
}
