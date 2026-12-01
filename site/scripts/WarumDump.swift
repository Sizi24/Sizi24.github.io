// Schreibt src/data/why.json (Warum, Fehlwurf-Plan, Alternativen, Bogey-Plan je Rest) aus der App-Logik.
// Aufruf: Datei nach DartsTrainer/LogicTests/Tests/DardoLogicTests/ kopieren, dort "swift test --filter DumpTests",
// why.json nach site/src/data/ kopieren und "quelle" auf den App-Stand setzen. Danach Datei wieder löschen.
import XCTest
@testable import DardoLogic
final class DumpTests: XCTestCase {
    func testDump() throws {
        let e = CheckoutEngine.shared
        var out: [String: Any] = [:]
        for lang in [AppLanguage.en, AppLanguage.de] {
            Loc.override = lang
            var m: [String: Any] = [:]
            for s in 2...170 {
                var d: [String: Any] = ["why": e.explanation(for: s, besideTable: true)]
                if let r = e.preferredRoute(s) {
                    d["route"] = r.routeLabel
                    d["alts"] = e.tableAlternatives(s).map { $0.routeLabel }
                    d["miss"] = e.missRows(r, score: s).map { row in
                        "\(row.number)|\(row.target.label)|\(row.hit?.label ?? "-")|\(row.left.map(String.init) ?? "-")|\(row.finish?.routeLabel ?? "-")"
                    }
                } else {
                    // Bogey: Plan des Spielcoachs für alle drei Darts (CheckoutCoach.noFinishAim), Endrest mit Weg.
                    var rest = s; var plan: [String] = []
                    for left in [3, 2, 1] {
                        if let r = e.preferredRoute(rest, maxDarts: left) { _ = r; break }
                        let aim = CheckoutCoach.noFinishAim(rest: rest, dartsLeft: left)
                        plan.append(aim.label); rest -= aim.value
                    }
                    var b: [String: Any] = ["plan": plan.joined(separator: " · "), "left": rest, "leave": e.describeLeave(rest)]
                    if let r = e.preferredRoute(rest) { b["then"] = r.routeLabel }
                    d["bogey"] = b
                }
                m[String(s)] = d
            }
            out[lang.rawValue] = m
        }
        let data = try JSONSerialization.data(withJSONObject: out, options: [.prettyPrinted, .sortedKeys])
        try data.write(to: URL(fileURLWithPath: "why.json"))
    }
}
