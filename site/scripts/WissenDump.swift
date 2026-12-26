// Schreibt wissen.json (alle Wissen-Kapitel, Lektionen, Board-Bilder, Merksätze, Lexikon) aus der App für dardoapp.com.
// Aufruf: Datei nach DartsTrainer/LogicTests/Tests/DardoLogicTests/ kopieren, dort "swift test --filter WissenDumpTests",
// wissen.json nach site/src/data/ kopieren. Danach Datei wieder löschen.
import XCTest
@testable import DardoLogic
final class WissenDumpTests: XCTestCase {
    func testWissenDump() throws {
        func tri(_ t: LText, points: Bool = true) -> [String: String] {
            points ? ["de": withPoints(t.de), "en": withPoints(t.en), "nl": withPoints(t.nl)] : ["de": t.de, "en": t.en, "nl": t.nl]
        }
        func part(_ p: BoardPart) -> String {
            switch p {
            case .dart(let d): return d.number == 25 ? (d.ring == .double ? "BULL" : "25") : (d.ring == .single ? "S" : d.ring == .double ? "D" : "T") + String(d.number)
            case .number(let n): return "N\(n)"
            case .doubleRing: return "DRING"
            case .trebleRing: return "TRING"
            }
        }
        var levels: [[String: Any]] = []
        for lv in KnowledgeLevel.allCases {
            var titles: [String: String] = [:]; var subs: [String: String] = [:]
            for (code, lang) in [("de", AppLanguage.de), ("en", .en), ("nl", .nl)] {
                Loc.override = lang; titles[code] = lv.title; subs[code] = lv.subtitle
            }
            levels.append(["id": lv.rawValue, "number": lv.number, "title": titles, "subtitle": subs])
        }
        Loc.override = .de
        let chapters: [[String: Any]] = KnowledgeContent.chapters.map { c in
            [
                "id": c.id, "level": c.level.rawValue, "number": c.number,
                "title": tri(c.title, points: false), "subtitle": tri(c.subtitle, points: false), "goal": tri(c.goal, points: false),
                "quizCount": c.quiz.count,
                "summary": c.summary.map { tri($0) },
                "lessons": c.lessons.map { l -> [String: Any] in
                    var d: [String: Any] = ["id": l.id, "title": tri(l.title, points: false), "body": tri(l.body), "why": tri(l.why)]
                    if let frames = LessonBoards.frames(for: l.id) {
                        d["boards"] = frames.map { ["parts": $0.parts.map(part), "caption": tri($0.caption)] as [String: Any] }
                    }
                    return d
                },
            ]
        }
        let glossary: [[String: Any]] = Glossary.entries.map { ["id": $0.id, "term": tri($0.term, points: false), "text": tri($0.text)] }
        let out: [String: Any] = ["levels": levels, "chapters": chapters, "glossary": glossary]
        let data = try JSONSerialization.data(withJSONObject: out, options: [.prettyPrinted, .sortedKeys])
        try data.write(to: URL(fileURLWithPath: "wissen.json"))
    }
}
