package so.simmiller.jetbrains;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

final class SimmillerCoreTest {
    @Test
    void passesThroughWhenNoTermsMatch() {
        String text = String.join("\n", "alpha 1", "alpha 2", "alpha 3", "alpha 4",
            "alpha 5", "alpha 6", "alpha 7", "alpha 8");

        SimmillerCore.Result result = new SimmillerCore().analyze(
            text,
            "missing query",
            SimmillerCore.Level.BALANCED
        );

        assertTrue(result.passedThrough());
        assertEquals(text, result.output());
        assertEquals(0, result.savedTokens());
    }

    @Test
    void keepsTheFailure() {
        String text = String.join("\n",
            "INFO request started",
            "INFO request 1",
            "INFO request 2",
            "ERROR payment failed: ledger timeout",
            "INFO request 3",
            "INFO request 4",
            "INFO request 5",
            "INFO request 6",
            "TRACE checkout worker",
            "INFO request 7"
        );

        SimmillerCore.Result result = new SimmillerCore().analyze(
            text,
            "Why did checkout payment fail?",
            SimmillerCore.Level.BALANCED
        );

        assertFalse(result.passedThrough());
        assertTrue(result.output().contains("payment failed"));
        assertTrue(result.output().contains("omitted by Simmiller"));
        assertTrue(result.savedTokens() > 0);
    }
}
