/* ==========================================================================
   BAANKRUMOD PRE-TEST 2027 — Locked-Coordinate PDF Template Engine
   Pure Native Canvas 2D (305 DPI) + jsPDF (A4 Portrait) — Zero html2canvas!
   Guarantees locked Thai typography, real BKMA logo, and exact A4/A5 mm sizing
   ========================================================================== */

(function () {
  'use strict';

  const PX_PER_MM = 12; // ~304.8 DPI crisp print resolution
  const FONT_HEADING = '"Prompt", -apple-system, BlinkMacSystemFont, "Thonburi", sans-serif';
  const FONT_BODY = '"Sarabun", -apple-system, BlinkMacSystemFont, "Tahoma", sans-serif';
  const DIGIT_COLORS = ['#004AAD', '#00738C', '#B87D14', '#072448', '#072448', '#072448'];

  // Embedded crisp 128x128 BKMA logo used as safe fallback (e.g. file:// local preview)
  const EMBEDDED_LOGO_DATA_URI = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAgKADAAQAAAABAAAAgAAAAABIjgR3AAA61ElEQVR4Ae19B2AdxbX22dvUu2R1S+7dBldsbFOMMZhAgNBJAJNQQkkIJAESk2cehPdCIOSFEEpeAoFAArwfk1AMphiMccMF995kS1bvV+WW3f/75mqtq1ukq2ZM4rFXd3d25kw5Z86cc+bMrMjJcLIHTvbAyR442QMne+BkD5zsgZM9cLIHTvbAv1cPaP9Ozf3Ryh/FOJ0Ohz3RYou2RmnOVrGw/XFRord4HYbbWucRiXE/N3lR079Lv/zLEcB3Vy5KjbVIltfdMtCi20YYmj5Es2gDDN1IBlIzNE3iDUOLEQ3IN8SqEK2JVzNEx30L4p2IL8ebOt0jFWIx9mtWyy6HaIeaG5rLnpn3WPm/EnF8vQkAmLxt1f1DxK2Nt2iW6YbIqWhQgYiRa7FZgWSN/30BLw3DaLvMOESqgES+//hFHkt7PmRhRtE9ugu5S5CgSLPom3XDWGk1tE1p3qjdi85aBM7x9Qxm93xtan/DskXRCXb3Kbou51o07WwgYrzVZknRLBjQRLBXF4x2dd+njQJhWEgYVosiKpYFoqgXQ9thWIyPNEP7ILqp5YvH5j3m7NNy+xnY14IAbl53s93mzJiiWYxLNc1yHrA73Oqw2YlsvQ3h/dxPIcGTU1hIELi8bg8oTw5gHnlfM4w3HLbmlU/MeKI5ZMYTKPKEJoBbP//xAJsRdSkG27WYo0+zRtlsGHW+UY7IEyq0cQir3SpulxssSNsIAvmrZnO9/uRpjx45oerqV5kTkgC+v2LhCIyiGzHArrRYrQWcg71APH+/FgG9arVZlSwBDnUUdX5TdO3ZJ2c9tOlEq/8JRQC3fLpwmF3T70QnfdsaZU/R3V7F4k+0TutOfSibkCvobo8TJPwqZJb/eXr2I5u7A6M/054QBHDz8p9lO6zaXRCkvmuxW9O8Lo8S5Pqz4ccbNuUFq90GwdHTYFjkZbT1sSdPf3jf8a5HYHlfKQHcvO5Zu6O5aIGhyf02u63wXxHxQR1+jBC8pRAUHo9OaH36sQlfnebwlRHA7Z/dP81isf0SI2OOAZ2Owt2/U6D2wAsywhfQHn725KyHP/wq2n/cCeDybYscmTXuuyEl/xz6e7wH7P7fOVgdkA+8ulvTtN9AcnzkydMW1R/P/jiuBHDbpz8dZbHaf2+12c6G3vwvN8/3FHFAvkDFFUyBG3Tdc+cfzvjVyp7C6m6+40YAd3z288vR0N9abJYcT+u/96gPhyQYt0R0vRaawv2/n/nLZ8Kl68v4fieAy19b5MjIcd1rFcsvYG9Xhpy+bMC/GixlaqZV22s83aS57/vzzEcb+rON/UoAN39wb1JUrP1JCDvf8bq8aNXXxJDTnz0eCWxgxRZlF8hH7xke14I/nPXr0kiy9SRNvxHAHSt+mqOJ4y8wgpzjbnH3pG69zgNWKl4DxiSDZnof8WE5B4s5mHM1GGg032qwWRA7wyRR/3vz/fH+tVEucHs3eDXtmqdnPryrP8rvFwL44Yp7B+pi/z8syU7xtB5/5BPhLt0tSY4EKYjPlcyYdEmKShK7xS5NniapbK6WI85SKWkqFY/uJUnAUksigQkX9/wl8WC1Ub2zgVCw3Nwf/d8lTEUEXmOv0eK98qk5j2zoMkM3E/Q5Afzos0WD3Zrn/0HYO8X7FQh7RHwqkD0nd6ZMHDBe0qJTQnaJy+uSooZi+aJ8k8RYoyU3PlMSohIkyuIAARjidDdLRVOl7KzbJ/vrDkmdq0EcVrsiiJAA+zFSWRB1/TAm0SuenvnL1X1ZVJ8SwJ3LFuUZNvdbqPApx3Pk+9g7Ri5G/ri0kXLFkIskLcaH+HByB8c2/0cSKpur5NPi1bL86GppBeHYLJDWj1dgHcGSwE2xnmAcaW3WL/jf8/tuLSHCLui6tXfBnu/RLIutdsu046HmeTC3e8G+rRarOIAQtxd2Bfy7ceSVMjXzVOXZEw75XbemYwrKDAyH6g/LCztfw9RRpqaTjqn69gk4hwADmHBWU7MUDKWwn2i6buyBF8L8P5y3aG9flNgnBLAIXjoVVvebmK/mefpZ4FOIB/IHJeTL2JQRMjipQM31Da5GWV+xRdZUbJSsmAFy1dCLZGjyIDV6TAGwtx1GQqhqrpHfb31eSpwkgj7mBMQ6RBHDg8VwiiY6CqRA4oclagcwoq33RlvPe+6sRZW9blNvASwyFlkqP3M/A0vWTf2NfLLfvPhs+UbBOTI+bZTYMScHhrKmCnnzwPuyoXKzXFgwV6WlD1dfcoPDDSXy+KZnxeV1K0ExsA7degZyfUjHr5sPuHSg3A/pgfDaiOCfXo/16ucu7J0Hc0c9KLCkCJ7HnDXjx1D17qNptz9Dq7dVTs+aIjePvlYKEvOUChdqZMc74mQyhL8B0Wny6r63xOlyytjUEZ33aDcrnhSVCESJbKvZHaRKdgcURrlhuECcrdAwPKRSXBzvnSCf8OkGZ3PYRxjiTlj38mfvdafMwLS9IoDbPr3vXCD/WThh2hWrCoTeR88c+WfkTJdrR3xLoqyQ0iMwKOUl5MiQxAJ5Ze8/oOp5ZFTqsD6qDcULTZKhaawqW6/UTZ/KGLmayBGvtwLfLqwNk813YPKRVZOOrxabbfLka2YfWvfypz32NOoxAdz60c9zrVbtdVj5MkmR/RWo1pHdLxh1FaRva0TIN+syIDZdciEP/G3fPyUHv7mYPog8cg6l4eOez7y6E3zpDfmsdK2cmX0aBq4hZc2VXWoHitUrxKM8H+K7U2xQWlQbVGfMnHjNGe+tf2V5j/Yr9IgAOO83F+v/a4+yz+rP5Vzu1Yi3xcmtY74jCWDtkYz8wF7Kic8Sl8clbxd9KJVN1fL2oQ9lSdEypdLtrN6r1Lr06FSl4wfmDfdMAqhtrZMPj3wmlw2+QM7Jny31rfVysPFIyClByXYuoIqsHmY98pBwsLsTz/6AI00s/CnG3P69s//+j7980u15uEcEMHrOjOvh9Piz/p73KWRNyhgvp+dM6RHy2ZlE1mBMBTtq9kqDuxHcZKRMSB0teXHZ4oRV8NOSVWok58RlCTlGuEA45sWOfw3yRSPyX1A4R6JtUTIhfYw0e5pld93+DpzA4Kp3C/DtAbsnq+8T1LfXUgOHrJXMgmdLZjQ1vfn8ivY3kd11uzo083rEthLe8Ln9yfrJpls8rXL9iMtkdu70HhMAu4GI06FMWzCFBIZGqI9vHfxQPoWR58cTblGqYyCnYX6nq0kqWqqEWgYNQkcaS+WOcTfIsOTBqm5MQ7vEM9teks1V22knAOIthgFFoa+R7t8GCzTGT+qmaiWujEabzXtm5bWz1vu/7+q+24qsR7c+CH0/tz9VPiKfgtuFUPemZU3qFfLZAUQobfmBiOW7eEe8XD38YqlqqZY39r8rPzn1NkUwfGeG5SWr5W0QCdl+cnSSDE8aLN8e/i3Jjss8BpOwaZSi/eFATbHR0NjECbpfkW/TvHKgJU9KWtLEHmWN113e/5Jn110gt0yOeAGmWwRwx6cLz0Y/XtvfNn6y/osK58qFg85VOAiFOBM5kf7SnhIqEDZH75ngMk9texGEUCPYOaymB2Kv0e2U1/e9DUxa5Lujr5HxqSMlxh6jQAXWi89pMalyZtZ07Y1d7yuNJVSZfRFHUbZZjza+dA4HcYPIXa2i2exz0yzNV1WJvBRpGRETwLt7zo9aUupdpFntdh1m1/4Kbkr96OQLCs9RRQR2cn+VS2ETwrz8auNTZBlYRoZmA8IgJ6p11cuwxEHK+hgO+f71mp53iiw98JkyFPX5pN9WkBWrl5sahkEOidUc4AQkcBIF/i9MXrzxrdpLTq31r1O4+4gJ4NYD91x+duyGWQmuasCKXOcNV3C4eKp6RH44lh0uX2/jKzHygW85O2+m5IK1J9sTFWfgKuDRpnL5snKb/OKLx+Sc3Fly8eB5StALRZyKC8SmSiGMVdur9va9uRgNtQLhh1tzjH3N+Zq9Dflsv+HxiBYVPdza0HwrHv+bcV2FYKkoVI5390RFafqfnZKUlW85RGOl73+otL2Ic2O0FSbkyfyCOYrl9gJUt7JyClh8YIkkwn/gOgidmbEZ8B9IVBc1gyFYb5iRNVlyYzNl8cH3pBSC4IS00YpAQhVEeEcaSmV39YEOGkGotN2NgyO5tBgxxor6ieIxbKTZ4GB4h9suufYl15svdrk5NaKhnGuruMhh004pdqXIVs9oRYHBpfY+ho4cgxIGKmEqlJm39yV0hED2TGRtqdwum6p2yNy8M1QCjuLAi2npX/DjCbfKRnCD94qWhSUAAkmJBgfhOOnD4DNhWeSLhrHS4ImhWBsMHdOzxe4YaDcc1wW/DI7pmgBe2+YwDMsdHPQOrE/udg/RDnsG6lbpezmAyKB+7h9MJPGdefm/78n9MTjAz5rSDfKH7S8C+bNlXPrIY1J9IFwSJImiMDEfkv6F8s6+j42yxsqwREDvo75FP1m/LtudQ/WilkzF+gPraD4bXqi8mnZr8vPLeCpKp6FLAshJrJ8NUjvd8FCz8FHcWtc4S7WeZljVgnWn8Lv9khI4g4kkLgLRM+cIVuBKneVqccd8x99QIRTRmHmIyJqWOllbulEe3fgHeWHX63LBwDly2ZD5ZvNCgWyPQxecljlJEiVZW1H0RXt8wB09jkKMz4BUkT+2qXzGJucQC+f9TgO4ADSC4Var4+JO0+Fl10KgJjdoNpvVaG1VsMh2POAFa92TZLZjpRGjNYEuu6Sjrupx7D3X+xm2V+2SlaXrZU/9AVjweGwPu1NTKloe5uJJYMeTMyZAj49TiON7xXJBEx50wKGGI7K/8TCQXQNzr1vF0VJX0VotldD5qbOPgz/BNRMvFi4cEbyvDFV82D9Mw2XoqTkTZM3RTXLJqHkhBdZqEFkk8MIW5PeCQl+lO03/omEM95hGHOBKcoMsWvZXWXRWWHbdKQHkfLBiIMxb8wx3R7sCnJNwglK8tso12ZgZtQpLgW5oUL0nAurdGyq3yOryDbKjdq+MgMGFozMvIVtibbFKJaN7Fpdh3zn0kfzz4AdyyaB5MgsLMiY3+LxkLez+H8Onz4kVu0SJQz47VhDpzxfriJGpiafIwIRcdSXACMRA1t7dMDJtsCzZv1yO1JdKVly6OGyODiAO1x0NuS7QIVEED2T79Z5EY3ndqZrboB9zZHVVHFuzTEsfaB0Pr5GwzqSd0lPW+5/fZrNHPUUjQ6jgBgPJspQZp0etxZ2nTzgBV//GwQ5wyaDzfCMzVMGIc7qbZHnJGhDBUpX+CszLSw59LCvKvpDz88+U6ZDaucijXL/DtLIniCeh7a0+KK9uf0d2VO2XdCwLW61WSYfqNz33VJmeP1HcmC4XfvqEtLhx6FiYaSpMszpEc+Q3euONj2snaQ2eeIFDWIf3XT1ojmj4Ebb+d9X1s+4PlzZM1yD5a69Zc5Lz3rfY7HMMF5aywgQXHKlzrWX6dMdaUCdPW+sdJ/Bg9YSSNt25OkOQ2bGH4dn7px1/lxqYaRl3+1ja5wf5ahshWw/TtKBowl9z5Ev546bXZFLmaJmUM07iYBVsADHuqzokq0u+lNSYJBmRMkg+KVoL4ut5XxD5TiB/Wd0kqXPHa91Fvqq8zcbjdLZaGt3TK24/qzGoQYgISwC576wZLjYPFhYs8fRZ6iy4QQTZFhBB1DqN00FvZALaAsakDJc7xi9QtoCu5lEihfLCo5uekdtHXydTsk7tlHA6a0dn71hOdXOtLPzkNzK3cAbm/vOCkte11Mvft72tCMEUZoMSRRBB5Ne74+XThskGfoH8LoS+cDBRZ0hGum6RM2u+M/OzUMnCk6hDn6PZMUl2gXwChZuiHNUzLStcp8FIEd0r7YCOlluqd2Ktfbkiz7AU6tcaph8C+wEFw/4Mm8t2qhXFc4fMVsWQQ/lfSdD9b554tYxOGwJ5pWdII/JrPMnGx/XTgPy4niOfNUT9LA6HxeI1vhGuX8ISAFyO5oKnhssXFE8iqPCmactdM6TWSDYgEwSliTTCAR36zQNLZXnxKuqDYedRSv1cgqVQeEr6aIWczqaNSMsPl447ihLA8rn+H0oWY9nkFPGO2B5pABzpR12ZxrLaqdjBFN0zth9QedoEUKlZnNIDXqnHkASQ8sG6JLRwstFNR0/sZIN2kKB90jpDSrw54AQ9IwJ2Ijv4lT1vygs7XpVy2AEYF3hxAmuFt099awMcRQeGal+fxuUmZIE1Nyk/hXCTJ4mgprUx3OuQ9SGjZt/tah5kfFJ7qtaq2zVK/30SSACGMTappSBkB4VUA2FoGI0DGbMiYf+BlaSK6Dbs2ufuqcZYY6c+3LZbqa7dlQu4L8+i2WQlHC9pph2VPFQGJxdINnz74mwxarWuxlUn++uLpEVvxZauYBfxwLr16hmIPTVzjFofIAcIxWlIoJXOaimHhdACkTiSYMGoh03fWNc4VnY35WPU057RR8hXFQA8qzXBZrixW0YOBNYpJAHYdO9EDQ5/RmtLYPqInpWNGi7OG12jtUo91Zho3yJxWqPmgbDY3cDpgFa1dfDzX1vxpdqRQ+mawiEFRiKCq1NbqnZC+h7aXfARpwdDUqx/dMbQkMg3Aa06slHq4WVE7+WuAll+tSfVWFM/RircSWpZt6s83X7PaYnagKt1KvK+EZg/JAGgbylKB6bt5rMhXKcu9mZpNXqScap9i5FnLQZjI8MLOfOEhc+R5YB+YQZTMyBxMPCZLl0jQQBj4fMXanSaeflL2cGE4R/f1b3KE6ZbWMdDtcXy/oEVikg7g2VBL+Cca9nRNNjY3DhMAwdQfdVZnl694zQgMgk9haECFuMXgjGxbJkNqcbBic4vWc9vObdBM9A+d03R1sJy2CKxvRIQWRMikP/MwHtK3X/c8YpsKN/SLiu0pTPTmzIEBUfzvsOvH0wTdiS/hHG0oVye2/h3yActXIgJmU3N9RgUtZ4k+vEZXzSMBilY1SJPyAx9FMlNs0D74JRnP0wMBBnEAXIaJRnkmM1MfRW4hk1KO+DN18paMowxtl16ge0gZkkd3dH9aSFUvTgtuGHz/98df5NJlVtlVs40yY/PUdu9iY9WWBi5r29z1TbZULFVhiYNwpr+KOwrTFSu4aXN5dhBNBKGndhQ4EPGEfEMW8p3yUtb3pQa2AlC7RdkKqp3rYbd2No4XHY2DcSot/fvqFc1a/tDbq7hWwlRMXmIqfN/FUSqOR+sPBVk+TlyxPRECPQHHuqeIo4HR2WmWWuMsbbdkmU9im7kRti+IQTyN7fuUkIYkZkdnY4SLVIOTyZuICWR0DzMk0OILAprZO10RVs46YdqjaCzKcREOttWUl8mS/Z9AsMPNuagYHozBQYiHm0zDsF5c4tzMOz6cVjK9U2EgWn79RnmapzFeH71glkdtpIFcQCLrmUZFiDfN2/0eZ2IbC5n1uhYTnVNlUxrhTHSvgfkWdEnhECKduCQBwba4ve6DhE3yixLNzNTOLO1EZzvQyGoFRLVNNUZWCgKGhQKGP4Q+XXN9bK/9rCsK9kiWyp2wWm0CQtN+J6IXy62kWqcx7AaRa15mOsHSaUrCSt5+vEb9Wal2341qw2HV+tZAdFQPwOCYbFkaDiMQBkQAt715SPVRYaj3gFaqTcdnKDSGGo9AIIoR6Xcamogt+hNIMJsUCU7C6YsoXsMY+PR7doE2PhDBcJajXWAv217C5zEqWpGDmISFPMQwZzuWuGtC6cNY0dzgVblTlQrAj0254aqTE/jvJ7cwKzBvWMYGYGJunrGPkWwOd95BhxJHHFmIAppCGBBvjN3zDe+XwqJDKWKEDIk1VJnFFoP6znWEqDOCdmF0NplVbLvzsiCrN2/fMLmMjNHv38gm8cBtXjje+fQHcb60q3avIbZkp0wIKQmse7oZqmD0SmGlsC2wNGupHrAwYqdsbcZzpotWVqTN95iR5Fk990JoEPYUfgxIw1TlEme3YEQJi3xosvAwLdBBICyszoqCoFZ2p+JiCZoC4nQM3MddknE0ehRVlQco8XcEeFGqTU4B7gYHqtNsCw2YiMpkkg00voH07uoWk/SqjA9fOkZblyS0KgXRpUjNZxOUDGGo81lmK99ROOfn/dE6sC4HDXqTTWPiK+DW3c1jEZmd9J+QD+BdJwf1OSFk4iz2tC8dq0ZBqWXNi+WO6deD9//6CAi4AIP3cVphdAUYjXkjzHK3OnYoJGNKwkyR5xlYpJV9ja1oq4uOLCYPRFY247PJJNm9E0hPmE2DtdhHKG7vQ4+nWi9A/0ZSNQdc0fyxDpL0OAOIgDoC136kbE4Ir8ByL8sM00WDqOFLgodz7mWb3DxhwFIIUU3erBW0NIq62sb5W8lFbKytl7NqdEBjePUwMZqsCbeOvIMbUwyN4Wao8iQx778i7G/YacgH+iUNjMWZIE10CVT4SF0w6grMXrahTFyhN9t/jPKrlYeukT+pIxxcjEcSdLgL0CXs7Xw7Hl167sahbhd8OR9dsMrsmDCZcLFHQYlFKJSl46cpw6PWlNWbFR70qXENcCodCdrTq9D84AN3j8mW74/Nk8yYuxSAeQ/v61YfoWLLNDsDgUw4A9bZwH8h08pkOtHZmNziQMmbl0+OVIld6/eJ8U4dYXcoLcBHRYdCKO9p9reJHznu1drFuu4roRAsqqCmGh5ZdJoyYqNRueSlaKS6vIrBs8kihhwibRoUHdyglyVmyHj4mNkU12jlIMrkML9AwmA/GEB0qWDsNh9nINhnpbniy3yUUOKuCQZngMO2BuZ1y3JjgSNh0fQRexYetTp0+KVMBKtQgdiuQqElA2X79vH3aCOjeNuH7p3FSblazQqbanYiXpapbSxVLaWbcd9jGTHD/DtKUQx5ArTcsbL73bFyuc1aVqzN56zvtYCgXnB0Ax59PThEsfjXhHiwBFPz02VI3VNsrYalsFOENiEwfEQkH/XxEKJxTcFGGxgk0NT4mVcUoy8drBC9WvHXlLJIv4DczBMO3pp85vPP++fKZgDGAJFmCgIH1iRFhDAlMQ46NE4GwL3ZvAhxHzq+GumY5r5OQNkQlKCLNi4UzY0OIOmBOY0oZKdm42vxfbqKj0VHCVDs6JcrnV6vY3y3LghRmpMCrZK+nKxjMrmOllc9IlXh1SLUWZg9GsF8OqNtvmxdyRn2jMLpskHh/Ya22sa8PHAOGN9Y7S8WFykjQQ/vGpQlnZmbgp2DzukESeeNrlFi6aYinyUf1KA9J9MKFCNNcsn5yPc0zIS5E97ywQrYyGDB/kLwPKvH+2Tz9rzo15o96z8NJmZkSgfldXhOLuO02ZIgOEiVX2CaxFMAOEABMaj4oEjlw2uApvfWM2vqfkysJOiQX0jEmIVB2DHICv5KnbgxMhfJ46S+Wu3SFGLKwheYJF8VkIXGL8yAqMMJxxg52fky/k5ATZ6wH9491F5uX6WJcaqGbE4WKXJ67LlePODwLLT6dN3Wt587ff7d0sUhh/rSAvBivJG+aRsrySj87NBABytZZifTZbsxOi/fsgAKUzGEjDgBIYQUceSsIuakf+b+ZmYbjoOJCYiNPbptwZlyNLSWkb1eQgmAE2DA6A53jovL7i58D6sqZdvbtihhB8zN1lyLk63uq0gW24anKfYO9+xwwZg+vjhoDy5c9s+6NORlWvC9SJ/ss0iD44YiClI0ZR6xU77uLRKXi6pkhgLyBTUiG/B2hpgfXPp4RZpDDm/MF3GbS6SXQ3NsCX46mJtG3V0i90HwY5j0NyPw7k7GSz7plHwKu5BYP5YwL988IBOc8/NT5UBG+1wPfMJ0J0m7uQlqDoIZcE8RTNC+o51ArfDKzukewcaFYtf84pBZ5a53PKTnQfkD3sPK6r2z3R2RookoSODauefKOCe6HFCCP1+YY4MTYTjUttQY3wDvJgX7j6ocvjQyCmES1AsIXQpzB6Ljzd8H0KYK8Q6COGQ45nIJ/BmCGrfGpgmo9ITjpXP+EhDK+aPyanxMgHTRPh6GVBLY+ScrGSlJUQKOygd6o5xEITbIAKA0Nyr48k5J4YKVA05FbxSUg4LHfi2DzMqaToEr3zMo9QWIgnM2gwkjU+IkzsGBdg2APipfcWytaEJcoVfIZEARprLhmTKKHR4V3VhTUnYt/Rw9LM6HrThkoI0wbYLEBBjfIEcLDBciWkgmF0Hpurq2RK0vh9EACi7NMIZIGRpZMthBpk6gJn6v1IV/Rpci444ik/E+Y+ukMDbIsk6SVC/HumTmo+NfsRtgvzx1KESiQex+RXRGbhj7wgnASrcjcOysKrHUsKHJrw/Py9Vxg1I7NHop10jHUR/QUHHY2mI+g8hNLZA1vCng9MhhI5IjIYNpLutMttAyEa1+WT+BhEAVDnsIwimQDNDV79KOPLLropFJhqMqCb+aEi+2EnxfoA2QfKuBtsOqoxfGv/behhMrs/NlOkZqcc6n+V4IFA9sOugmhp6MPiPFXHF8Cyc/hEFW75/LY+9VnUnd/nBmNyg6aw9Ved3ZP+ng3jylZ3DVw5Hfh10/p+uO4ADqrmx19eRJMw4yFDnQ61sRT/6dW/nhfi/RSaIAEf8o3gf1Oeg+/LergNw7JATEOn1QArvz0hJlMWwGVyUk9GONDS4GZT+mwM4XSuwZmGeXYA1FPaHe4YN7JgCsF4uKpPlNXVK9uj4MvIndvYAIH8BJHta5kIFxp+TlQQXdLhOdiDlUKlDx5EDXA3hLxCZK0pq5Esgf+khnPMREC5GenLQ0LUKSBz0CDuNxdY1AXhx5B2+0wpNN7BqQRBDRnDUJKBZabAPzEtLlv/AiH9v6lh5A9dMCHv+7NoJWeD2LXtkJQxCMWhYJIFGwXuHwNoW3X5gJEdOsbNZ/mv/4ZD2hK7gsqmBzV0wIlsyMOpME7Q/DOqIN43MweoaxMo2JsHeCjV3++cz72k1HBQXLbMxhQSG1w9UAFE4r6CoQloxLfpjYTyEzYmpceACoTlTICz/Z544DSnwqH8c74PkimjDXeTVbJUwsWUfa11grjDPRO5pQPqa2ROxL8+u5uFjPYt3/sgvAcK+/+UueRdqY1aEGoAbHGU2JP4rc6E2mT2PunjRIWT9pa0uSejm3E+k7YOlLh7zcWa8z0DEeuYnxcp3BmfIEzsgT2DKMkML6jB9QIKcBen/WHvwshVcYVdFg4zLhuXIr25mPv9fCrBz81IkBSbfYzBQj4MY+e+V1EIjssrGGlgQofvTEER4TGeHrns5hMGVlZDTQ/ge+JfR4Z7U7cHaOJZkOsTjIWjYxdenVUFpKid19ySws/Jg4KEQxsCKq8sPGJ9TwCHuGpovFw9IxTTBdbmugwuIHg2DUpwfwRCBB3Ai17vl1RLXTeSbJW5DZ7++p8x8PPa7AKM8ETD960bZ8PuIt7XZB1Ri1OGLo7WyBOzbf8QeAxRwY4dJm1J9YFhaVInziOA6S3xhkL+6vzwwicwH4aWj77rFBMipNK2i1Rp1KBBgEJa3XTEGGwF1boEJTNu9Z1IdLiKow9UGhTb3s7CQ9NqUMfL4qEGKEpUG0UkpNM5sqW+E1y1mqLZ0JKZCrCucD4GQVjkzvhMwQa/4Bc9ndx2VJsJtA0C4w6CjfxNqWhMIlNFkvVPBgucXBiPvt1j0qSZ1dBEIY0JKrEzMpPzgC4TtBVdYfLBSWRjJ4GG9lPeLa6Uaxif2HwPrNBCc6aysRGlBnSINXEMBFg41XDe1JjBPSCyDA6zvKQFQBiCCeNW2XXX4bcDVjDmfPcwGsZFsEJv2PejyT4AIwm9B9VWbRqYVWDd47gA4mYkpvLIh/qERBTIAIyOc5O6DEPovF2q21Trl3f1YdAkgodtgo48HfHY39fZbYCiKBotm3RnYlk0V9fLOkeoubfU+ItLlUhAVzM3HYLAtW8ob5FPY+82VUwqae+ubcT4hlDL/gLQXgQDBV/1jO79XnFH/EuUEUU2QDEBIXqt9o9YKuyNJp62hnZfge8vOWFNRIzdt3oMt0xYl/bOa1Ps5IcTgd0R8rNwB692U9GTVAXyPFRy5fGC2rKhtkL8cKQcrD0mXqhASwSMggG9kpclILCYREbzyAHchppQ7t+9XcoBK3I0/FsD9Leb7C4dmAjm+ZhPuKVDVLoQO/tKhShmXGCPfVGbbjp3/AvJxRRDN6zRAwJYMyBoXh+AgrdCG7oHgiW8tHYPBk1iTOR+gHu3BkDkQHrn8Xo1BFYnthN9mBuCQx5mEJADD6d1iRHmrIQekdyy8vRrh7siGD0EYiwcS/fuDTeC1o6lZPqqskWfHD5cL2lRCxjPtTSCC/ztaqeY3DMqQgf2hlk93H5KXJo1p73R00jX5WchfJZ9BsGT5/t0WElhbJNNxetlU45RlUL/Ogwroqy1+gNUbRufIS5DObxqRpfRx/9F/AHkWI4+lTeZpAxn0w+ZQgDw3KwX+2R0Pvia8aUAqr1DBLI/vSAsUHi+AEPkc5JYEOmF0FkiVbneLbrFsCJWsndz83pZfNK0cGNmIc2b8YiO7xV5UNY/RUkfqNC8+05ZOKb0VrXgQtvpGUDCifAFxwyDgZVDA6YLBUdh7p6JW3jhShvw+AESiDfEPwzpI5HO0dSeY1XhqRzEMSn6cEvWaAcn+LiD/WzATB4bnMPpL1UgMfBP8TERyZa+90e1p+C7c1Z6q/e5KaCid+RgcS4k+wRrA3prauj3H4vxuQhIAKojqyPJQFfXL2+NbEkU9BCZatXxj3weKU4VyKukQG6oYQzX+ob1FUt7cUUgaD4MTVx0bufkjVNYwcaQXum8tK6+XZYerOxIW6vUInD1oIDJHIwnvCOboV/b5pqyu6I2yST5G7tlU6/x4E+FEerVXHb4Ymcnwp4jp0iaAk13JNlbID+aHPOYl5BTAgjSL4x0cDPUAakdltb3sLu7MtYBQnU8o7Ig6zHe3gN3TQ8jsUBJbFZDZwNMuuyiDcMhNDsCH4Nd7iuTX44e15wD8O2Eoeru8RnbD1hDRKGnLzXIJ+/fbj8g5ULdQhHpmHHXwwG74M7hFGT6MmQihsKvQDOl/Plh8KnwKzDYT8RXOFnl2yxEl/IVrN41R10P1HAKtxMcl0H6UeVFBhqzdeBBtDF++4XYBl9q74eoXlgActsYdLj1qMz9LEnhIlAksVIUhOmIzpy5OM5HfL9NnwUB0D3wC7gKSzI4wk7xXXiUV0IM7EwLNtEQKWf1fsbp4GWSJaX5CZbzdLg8NHyhXbtylEBiqniYc/1/CpNfNJ2X1sgp6/QwIfybW/ZHvQxwcSKE1xJAw/IGEuOd7EuxlYNuBYTE4yAObiuCQ0lFm8k9H/0DaBciF/MM8aBO/3Ho4fBvB/uEHdqhVHCv98/nfhyWAg2ed1ZK7dOU/Id1Mps9dYFCNCiGpTU1LlHeg2wd3ChY04Bc4FNJ6Gsy47FgzDTt0H9S7x/YXqyVcMz6wzMBnzl/NgPOLXQflHynjMBJ8MxoJ6+ysdLk2pwo+hOXKmBMpTBILV9yehl4/Iye8f+yLsBscdrbiwIjwo8+sLw1YU1JjsHbQDo/lUNZ4DWpePGB05u7lQruWQM28D46miab1EG0cC5vELLiLfVxWG9KUzs0ghu5a2nD9tOCFhbbKhZYB2l6CXS/G6McuiOAxpDoKlfAP7PjUKAcMFWlAQOCVrkYpka/YGDISLJG/s96pRmsJtAcKi90JdDpZWdcgLxwsUbD88/4U3sppqE9Xa/v+eXjPUb20pFo2Qi9n/fwDn2uAiD/uKe0Uaf554IyJbx/wKLmOuv9mmHTXVDUq2YM9Ge7iCuvuxhZ83aTdjsO0tNZePShdmcL9y/Pdw9bi8eBjo8arwe/aYzolgLJzZ2xDQSs0sFT/wMI5t66ucypjDzuF3aS6ikTR2cV0TI/LBdb210NH5eK1W+WAs0mt4hG2GZiGwR8FgYyS6WmoeeJAiRyGSdisC+uQA3ez/xw6EB4+7VBNWPw1703Bk2UxcEw3IM8v1h+EczTNIW3ta6vPk2DZhxpblSe0yhDwxx82X9HT95I206//u/+DqZfGpYgCyn5pr880zGqYdaesMhBcIdAAxjMBwP43pxjezzuD3ykBoOXYPqO/qBAaAIVz2i7o9DdiQWcbDDjUcblUSxWvs6seQtN2pH92/xG5YM0WuWP7PmyX9igW1o4m32ig2ZSjl/AImxfWtI413qwStQe6nC3cdUjZCMx60LXrirwBMhfyAYUwBr5jZ5EoeFFo5eqcf+AT5ZBPwAHu+myXFNU2qXRlYPkPf7Ff/mdnCaazjl1HhBAO4fnDbsCK3hSs4hVi3Z+yEd+x/Koml7x/pAb2h45w/Ovhf0//g9XQUPZWO1EO2gE4hJcWGyXnQE1tDdR7CVfTXjm44KwgLyB/uCYh+cd1uE99d3VitEVfBc/q0QJE+Qdm5po/569UBzZIUibo2Jf+ydUr7s2vg6BHP4EoGBrDSekcF8mwCdC/EP3lCwBfAcmfSmqoiruQbgBGg7/HEatETlPTZnMgvCS7w3BXg5S83FYAnwQgqRaOGEwbGGiSTYP1LgFwm1DvErD/QCMX85CGYuBTmOK3hEzYDSB4Iisd+c2lZRZD4q4AETjwYDYvsOzAZwqCKdE2xVFMAZrcqwH1YjnHOBm0AhzyVWZAgK/+9mlHAuH4P4dosv9r333O+6vutNhtvwt3YCQb0NVCjgmVBbKipPtwDTcrRZiBDLIr02cgK2S5nDZM5LJMCl+uanShGyYSvsdfRTR8CBGIXNaF6czyQ9XdTOcPgnDxP4jLMM6E5Z++q3vVJwGFswyzfcyv4YRQr9v1WPX1M3/SFbywWoB/RuzXfNlIct+Nz1cXwlnE/5W6R1u63ZiANhyDSYRzvdw365JIDKwhYA8PC4kgBHYqs3EK4dYrvlOEZ8UTNpRA4DSLCYLMfC3EKALZrzm6OAWRK5DrBTJv1tFMx3zMzZHO7W/mPgLG9yYQ2TSHhw1g/YbHVee1RT0dNo3fi8A2+L1qvz1yxQzsnrQ+rQSL9ug+v2PnJkFSfhB2gv/E9dDgXPkB7PtxiGvDRUiuEYqYzDjuYJoG7+GBEAg5ehpBXJMSYrXzMhI1ygPhQjPm1G/mpMi87CSFcPY5U9Na+DN4Ase36f+MCwWF9SWRXIr5ubtaSLg6RRKPwz0xZeov1V07ZX8k6SMiAAJyulx/NNwtu/uTCIggbiCphXzwdHGZPIdNpPugGt4MQw/3AHA0UWhSwiDSkt2zczm6OFrJPfhMDkJEMR2FU7qP58CPsBIWyDPSkuQK+CGsb25Rhgh68nBUUfc3pxvWg/kmp8XJ3aPz1EIRkUxP4POwjn8bCIBCItfkOeITQKCc5/FfzfOsAx1jKN/Mzkw8NvezH/s1cO53tZZ7HfbHIy0noimAwOq+Masm5r2Vv8T3gv8SKfCepquAwLYXGoYDrJ/sdyJGLwWxe2Hjb4awY6Bzn8KycRoMKNcCmXRidSLtk4dL5Vz4HZ6ZFA95FXv4EPcoXMSpDTTg+bxMfNINS8gPQgOpRJ5Lc5NlXFqCVEG6JzIXw/pXCfgXYdRugppXCmeMWujf0yDFfwYJnCN6LFbyqI+TWKbANHsN1DAu5TYB+U9gK5odE8OP4DNgQ5k8RZzSKonneAQOTt3t/p/aq6cfjLS8iDkAAZbWH/k7Tg/9SHO0H5AQaUGRpuMon5uWIv+B7WL3AeFPjCiU9djkMRTrBkur6mUh7AZcAxgLJOdGRclfsAVs4aFSnEOoydQ2Vn8I7+/ec1ipqedCBaTGcUt2uiwszJUPsBRdQ2dLq6FNyUwySBy/hVFnDEY7iY2jfyB8AxOwV48E+HZxtcyBTwA5DD15yqEFHIT0ngLiuw5byR6FSnjv5sP4bnCLXAS37athnl0PVY1xH8PIkw7nT52soZ8DV25h99+Mwxif7E5R3SIAueIKF6zSP4OFydlTj6GuKkd2vhZnB/wJJtwXSyvlhzsPyuzUJNmChaKBXEeATDAeW8zpq7IK7mHz8Y5xg2BiBg0oO8AGxFsgKZUBWQx0IjmCfQeXYSfyNdiVPIjyADYMluIY/JdgirWiTOrw5hTAaYEqG4XGHeAEVC8HgyjmgP2/BadNFjQSal0xOERRs1vZ8ZfDqjccCz0pUTZZW1mvFms2IK4MhEH4/RpQH+gzHo+hPVD53ZnwGI08dI8AALf0vNlr4WHyKIWN/gisUCNG7GFMA9yFW9TSinldl5/kZapVxEeLjspSeB25EEcOsQzI/u+iElmN/QDsZl4+TcCnGqkGAplLq+qw+cQjf8Q0cT/yUbD0YgJEp6k8dAiB7qwMKsMx0hlIULzegXfufZj3KVfsxMZRbug83OqRPBhheF8PjjIK3kKsL2WJHMTXYxv5QCwfp4EoTP1fAe2HPzjVFQ1xv1B7w8x/dhd8xDKAP2Cv1vC45tLmaw7HtHC2Af/0kd4TeQ0YfdOS8UkmmE+pv+eA9a+Gh08VjFBnJMdLEpyUzhmQps4U2IHl3tlg+1Mwos9ITfatQoJ4OI0Q8RQGbRzNuCcTjgOSN8Fc/FZlrSzISceHGDwanTFpJVwOl+67sSOoBDJAIdh2C5Bahwu0I2vByu8ZlSvvFNcoOPUgpEMwHH0MueCBcXlSjSXdfOwnfGznUSUc3ohVv9OwVj8iLR5TBh1Y2bJ+Cj7Wv1fTvQ/0pIQe1yznvVUT4U37Ecwpydh635OyQ+YhpESMTtNE6gQC2eEMgzGyMrEusRXrBskQsMoQ/wSWlV+GS/gGyAkpIJoa+hMAaUS4CmSPxCICG8uLqiHdvbH/z2ipgJtWery2BE6Zw+OjFOHsglBIXZsHNVEmYCAx8p4cgdMU9yLQWzgPU0EW2P5WsHrO9fivVghHJ0TLdjiMmCZoltvngZWxWmER1i+puW5m2DX/zsrt9hRgAis5b/oGLJTcr/YPsCJ9FNRCDKTqKkwBlbhaMaIpnPEqghywBruIqHLtw9QwG94/oyHVe1A+TdJVIIgW6O8kF6pn5ABciaMAx2cahKiiReG+FmXgHAicnGLAlp4CCV+TzUDYbsz5NNxwcyjVTKqDPhbuQziilLygVFLkOQqOsQn5kAycxmfwoaFoNQTBfkU+2qhYv1f/VU+RT5T1aApgRoaj501/Juf9lVMsUVE3Gi2drjn4MkT4NxxVqrkdtEZy41ays0EAP4dH0CUDUmQVFpgoyE3FNHE1NptwqG7EMvNr8Az6Edh9MgjIjbjnIVgWgX1/F7uLRmH0tg7wYh63qtPLZkPavwxOIET4BiwA/Q3Onj8Znq3sADwGhiO6AHmSYfP/G9zGqAmQWxwE0eTG2GQmzvR5FSoi9X/KFP0ZaO6Fxe+dypiUh3tTTri+jhhms8Vxt+5yf6xBJTtegaPvVMz9lZDs38Z8TvY8BIaeGCDkW5AP/gtLw3fDa5iu6TMTY2VrU4vcD2eTtY3NMgcq5jkgHCgR8mMQz7vOehmQECX50DCuwkkcj8PJ85dbi2Uq9P050P+nwuHiDUj+j8EB5NvDMuVPWMJ9BHP9VXDtpoxwPmwGDeA8Z2KjaDNwbk43/doXEMB1j3sL/HRuFrWRp+el9ZoAauZOrmu16teBCHZCKOx5TSLMyXFFtnwBRvlIIP2hwmwpAPLOgb4/DlvSKOQdhvWQbP4ZSPwfYMpIACHQiPRNGIkYPxlEsQbH1dGDaG2DU9te7zRGQGLPR/wt8Py9Z1Q2jrGmR7Ng21mL7IeQR/+ALVTrIN1XAfGUVb4ElygER6BsMgE7dj6CK1kUyurXwHV+r7ccM841UPlKeltWr6YAs/CqOTOKs99f/W3d633HYrdnhvMhNNP35pcdnwvNIBUd8SC2lZMg/gEV7x7sLuKxc7l0N0Og4ylNwHNTE6UKcsTvDpfBnoD9+NAYDrfiyEx4Cn2BaSMPGywK4qM1rtvvwO6gn8GAQwe4U+FuhdMp1cGXarUNcRT+yNmxiKyERHKitZjr78O+gZ31LdQqIvJnZP16FGhZRNOwYeT6mgWztvYIRkCmPiPXo/NOWw9TxGXQpStw5klAMX33yNF/ZkqCfFhVKwdh8SuH7r2juUU2w6eQNnluQXsImsEdOHnrOqwhUFUswPR0MTjEVfATHB0bo9TAGTji7ja8/yGMSHa7ZmxwthhVkA0emZAv98KUeztOCaFK6sSIZ6Dw1wgiMQPvOdd/DKeRUzBNvAtbAQXVfgsK+ZoTltgbAk/87k2ZfV7j7CUr51ls1pex0prm++B0b6oXnBeDTp0M1ogb08CCKCXlU8+vwsifCuRSzVsFIZBq4SiM+nyMeBIDJfxSjFRa5ybGxarFpjoscTfVGrq7wWs5LTUWn6m1wPbgVIs/qZAruIeBIZFGHxCFukeaShAHffMvhq//wi2HlaOIetnXf4h8w+Byxfdqbpj5cl+C73MCYOWyPlh1JnTo17m1rD+mA6KAFfevPIlAEQJ+yZr5j3M8WRxVP3rT0OGU8dQmmJarheRVyi0ANh9XFVYcPTrNCGp0Ez7HvGK8vMcL2gcYCJMLVD8Bt3ge7uG7ICt016HVB6nzv8qzV3QnTjNfgJH/euepu//Wvw+7n7uTHDlLVsyEov1Xi9VeEO7bw51kP/6v0BNucAG9Cd/ZjLBXyPHJEGgvUKbkvq41rHygxkrD8NxYed2st/oaPOH1mQwQWLmS82eusBjaXN3jWqdFB51RHJj8hHi2xYM1WBQDiKg+nI5ILBQOedungSuuhuz2erwX9hfyWd9+IwACP3LuaXtgPr1Ab21drEWBCNC/J2wABvGBAs0Sgxp2A5t93iL0kVpu93iWQXyZV71g5ur+7LM+r3/Iyq5bZ8+pdj1gsVjvQ9/iFIdgv8KQ+b6CSCwyGq5K8HXd5zB6XKvgk/Rpvn7W2uj+cbgvfvdlnY4PAbTVOHvJqkstDttvIBwWYOMpYrsx1Pqy1Z3BQo/g8HHdU++NWBboDFyk72jXhwSCpSn93urvnP58pPl6m+64EgArm7VkWaHVGv0rOJRcoVbtQngZ97ZRvc4PunRVQ8l0tTkL9BpgJwDgx6fO8ve6PwTb+UHVdWfs6CR1n7867gSgWoDPZmZ/uPp7EBIfwLazfKUlQJI+YQJ6BR8gMdxV3v7rH8719OD1eCog6v863uN+sqtdPP3RP/3XwAhqm7tsdR7Wcn+OqeAG6Ls4ohAuXCcKIaBnPA04XrEhcrUwgiarJArxvk2Hr2Jt+0HY9HdFmrev032lBGA2JmvpyjNgsvk5BsVcfK4GQ4/W+K+eI6AG4AKUCvtmKjCP3IGQtwrb6B6p/PaMt80++Kp+TwgCUI3HtJD14fr58NTDdibjDM6LihC+So6A3uEHyj0kgp5qBWT13KdPg4HuXQdb4uOV0Qlv9HYZt68I5sQhALNFr73myEkZeD7kg9tg7T8TMgJ2coIj0OXmqwjoIXxZTvfgY0UoPvL+ghna56oNNxVNXw2h92mb3ri47Lp5oQ5P+SpapsqMvEFfQRUHLF1+uk1zXI+iL7RYbfjsKSz5WMjBcDy+tUEveRowfrFY1CkJcLTzZDX8wmGjBtmWwF3yhWrXtk/klls4r51w4YQmALO38j5amQsGcImm2S7C5tTpEKLiFTFg5a8vHVLN8kL+4qwEd41X9OYAeYAjHSyeSIcQ2wxb4noIsv/ExuM36m44fV9IWCdQ5NeCAPz7K+O9lUPxcam5EA3OBxFMhVtnJr91DMsdGAMJAtyhP+QG9hSkQjf2hRgeWNCBeJ7AaXjdPCVyPV6/j29QLq1JLN6BDTRcRPxahK8dAfj3qlIjvfophmE5HX7x0wzNUggCGGixw2sTI1KxaxIDEcWVm0inDrJyOg3SvYtwkJVEBf8GfsS02FXpPQC3oPX4vtJnHhyrW3fdtAP+9fo63X+tCSCwo7PeXZ5hscfkYZfUMOB8HFzBC4GxLHw/OAfoSwIRJIJR41Ok+Ow3N1N1CLBLYt3V0AwX0M/tVfXAfgl8BUqhCBQBxmbQwG633lpced7sox2yfo0fAjrha9ySTqqe/o8VCbaU2GhbU0sSvssdBy+QWAOH5xoWGHkQsDaha9xAoHuasberyZOcWOuua26pXvteoyxadJwlzk4acvLVyR442QMne+BkD5zsgZM9cLIHTvbAyR442QMne6DXPfD/AV8MAzP/HZreAAAAAElFTkSuQmCC';

  let jsPdfPromise = null;
  let cachedLogoImg = null;

  /* ------------------------------------------------------------------------
     External Loader (Lazy-load jsPDF only on PDF click)
     ------------------------------------------------------------------------ */
  function loadJsPdf() {
    if (window.jspdf && window.jspdf.jsPDF) {
      return Promise.resolve(window.jspdf.jsPDF);
    }
    if (!jsPdfPromise) {
      jsPdfPromise = new Promise(function (resolve, reject) {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
        script.async = true;
        script.onload = function () {
          if (window.jspdf && window.jspdf.jsPDF) {
            resolve(window.jspdf.jsPDF);
          } else {
            jsPdfPromise = null;
            reject(new Error('jsPDF global unavailable'));
          }
        };
        script.onerror = function () {
          jsPdfPromise = null;
          reject(new Error('Failed to load jsPDF'));
        };
        document.head.appendChild(script);
      });
    }
    return jsPdfPromise;
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      const img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = reject;
      img.src = src;
    });
  }

  async function getLogoImage() {
    if (cachedLogoImg) {
      return cachedLogoImg;
    }
    // Always safe on file:// AND HTTP/HTTPS without tainting canvas
    if (window.location.protocol !== 'file:') {
      try {
        cachedLogoImg = await loadImage('assets/logo.png');
        return cachedLogoImg;
      } catch (err) {
        /* Fallback to embedded data URI below */
      }
    }
    if (EMBEDDED_LOGO_DATA_URI && EMBEDDED_LOGO_DATA_URI.indexOf('data:image/') === 0) {
      try {
        cachedLogoImg = await loadImage(EMBEDDED_LOGO_DATA_URI);
        return cachedLogoImg;
      } catch (err) {
        return null;
      }
    }
    return null;
  }

  /* ------------------------------------------------------------------------
     Millimeter Canvas Drawing Primitives
     ------------------------------------------------------------------------ */
  function mm(v) {
    return v * PX_PER_MM;
  }

  function setFont(ctx, weight, sizeMm, family) {
    ctx.font = weight + ' ' + mm(sizeMm) + 'px ' + (family || FONT_BODY);
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    const px = mm(x);
    const py = mm(y);
    const pw = mm(w);
    const ph = mm(h);
    const pr = Math.min(mm(r || 0), pw / 2, ph / 2);

    ctx.beginPath();
    ctx.moveTo(px + pr, py);
    ctx.lineTo(px + pw - pr, py);
    ctx.quadraticCurveTo(px + pw, py, px + pw, py + pr);
    ctx.lineTo(px + pw, py + ph - pr);
    ctx.quadraticCurveTo(px + pw, py + ph, px + pw - pr, py + ph);
    ctx.lineTo(px + pr, py + ph);
    ctx.quadraticCurveTo(px, py + ph, px, py + ph - pr);
    ctx.lineTo(px, py + pr);
    ctx.quadraticCurveTo(px, py, px + pr, py);
    ctx.closePath();
  }

  function fillRoundRect(ctx, x, y, w, h, r, fillStyle) {
    roundedRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }

  function strokeRoundRect(ctx, x, y, w, h, r, strokeStyle, lineWidthMm) {
    roundedRectPath(ctx, x, y, w, h, r);
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = mm(lineWidthMm || 0.35);
    ctx.stroke();
  }

  function fillStrokeRoundRect(ctx, x, y, w, h, r, fillStyle, strokeStyle, lineWidthMm) {
    roundedRectPath(ctx, x, y, w, h, r);
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = mm(lineWidthMm || 0.35);
      ctx.stroke();
    }
  }

  /* Centered text using consonant-body metric so Thai tone marks never push text down */
  function drawCenterText(ctx, text, cxMm, cyMm, sizeMm, color, weight, family) {
    setFont(ctx, weight || 600, sizeMm, family || FONT_HEADING);
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(text, mm(cxMm), mm(cyMm + sizeMm * 0.33));
  }

  /* Sub-pixel exact digit centering inside OMR circles and digit boxes */
  function drawCenterDigit(ctx, digit, cxMm, cyMm, sizeMm, color, weight) {
    setFont(ctx, weight || 700, sizeMm, FONT_HEADING);
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const m = ctx.measureText(digit);
    if (typeof m.actualBoundingBoxAscent === 'number' && typeof m.actualBoundingBoxDescent === 'number') {
      const offsetPx = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
      ctx.fillText(digit, mm(cxMm), mm(cyMm) + offsetPx);
    } else {
      ctx.fillText(digit, mm(cxMm), mm(cyMm + sizeMm * 0.35));
    }
  }

  function drawLeftText(ctx, text, xMm, cyMm, sizeMm, color, weight, family) {
    setFont(ctx, weight || 500, sizeMm, family || FONT_BODY);
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(text, mm(xMm), mm(cyMm + sizeMm * 0.33));
  }

  function drawRightText(ctx, text, xMm, cyMm, sizeMm, color, weight, family) {
    setFont(ctx, weight || 600, sizeMm, family || FONT_HEADING);
    ctx.fillStyle = color;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(text, mm(xMm), mm(cyMm + sizeMm * 0.33));
  }

  /* Auto-shrink single-line text so long names never collide with pills */
  function drawFitLeftText(ctx, text, xMm, cyMm, maxWMm, sizeMm, minSizeMm, color, weight, family) {
    let curSize = sizeMm;
    const maxPx = mm(maxWMm);
    setFont(ctx, weight || 700, curSize, family || FONT_HEADING);
    while (curSize > minSizeMm && ctx.measureText(text).width > maxPx) {
      curSize -= 0.15;
      setFont(ctx, weight || 700, curSize, family || FONT_HEADING);
    }
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(text, mm(xMm), mm(cyMm + curSize * 0.33));
  }

  /* Thai-aware word wrapper using Intl.Segmenter with safe fallback */
  function segmentWords(text) {
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      try {
        const seg = new Intl.Segmenter('th', { granularity: 'word' });
        const out = [];
        for (const item of seg.segment(text)) {
          out.push(item.segment);
        }
        return out;
      } catch (err) {
        /* Fallback below */
      }
    }
    return text.split(/(\s+)/);
  }

  function wrapLines(ctx, text, maxWMm) {
    const maxPx = mm(maxWMm);
    const chunks = segmentWords(String(text || ''));
    const lines = [];
    let current = '';

    for (let i = 0; i < chunks.length; i += 1) {
      const token = chunks[i];
      const test = current + token;
      if (ctx.measureText(test).width <= maxPx || current.length === 0) {
        current = test;
      } else {
        lines.push(current.trim());
        current = token.trimStart();
      }
    }
    if (current.trim().length > 0) {
      lines.push(current.trim());
    }
    return lines;
  }

  /* Crisp vector scissors icon for dashed cut line */
  function drawScissorsIcon(ctx, xMm, yMm, sizeMm, color) {
    const s = mm(sizeMm) / 24;
    const ox = mm(xMm);
    const oy = mm(yMm);
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(s, s);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.arc(6, 6, 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(6, 18, 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8.12, 8.12);
    ctx.lineTo(12, 12);
    ctx.moveTo(20, 4);
    ctx.lineTo(8.12, 15.88);
    ctx.moveTo(14.8, 14.8);
    ctx.lineTo(20, 20);
    ctx.stroke();
    ctx.restore();
  }

  /* Crisp vector check-square icon for checklist header */
  function drawCheckSquareIcon(ctx, xMm, yMm, sizeMm, color) {
    const s = mm(sizeMm) / 24;
    ctx.save();
    ctx.translate(mm(xMm), mm(yMm));
    ctx.scale(s, s);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(6, 3);
    ctx.lineTo(18, 3);
    ctx.quadraticCurveTo(21, 3, 21, 6);
    ctx.lineTo(21, 18);
    ctx.quadraticCurveTo(21, 21, 18, 21);
    ctx.lineTo(6, 21);
    ctx.quadraticCurveTo(3, 21, 3, 18);
    ctx.lineTo(3, 6);
    ctx.quadraticCurveTo(3, 3, 6, 3);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8.5, 12.2);
    ctx.lineTo(11, 14.8);
    ctx.lineTo(16, 9.5);
    ctx.stroke();
    ctx.restore();
  }

  /* Draw Header Background Gradient + Subtle OMR Dot Pattern + BKMA Logo */
  function drawHeaderBand(ctx, cfg, logoImg) {
    ctx.save();
    roundedRectPath(ctx, cfg.x, cfg.y, cfg.w, cfg.h, cfg.r);
    ctx.clip();

    // Base blue-sky gradient
    const grad = ctx.createLinearGradient(mm(cfg.x), mm(cfg.y), mm(cfg.x + cfg.w), mm(cfg.y + cfg.h));
    grad.addColorStop(0, '#072448');
    grad.addColorStop(0.56, '#004AAD');
    grad.addColorStop(1, '#00738C');
    ctx.fillStyle = grad;
    ctx.fillRect(mm(cfg.x), mm(cfg.y), mm(cfg.w), mm(cfg.h));

    // OMR dot pattern overlay
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    for (let dy = cfg.y + 1.4; dy < cfg.y + cfg.h; dy += 2.6) {
      for (let dx = cfg.x + 1.4; dx < cfg.x + cfg.w; dx += 2.6) {
        ctx.beginPath();
        ctx.arc(mm(dx), mm(dy), mm(0.35), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Bottom divider of header
    ctx.strokeStyle = '#072448';
    ctx.lineWidth = mm(0.5);
    ctx.beginPath();
    ctx.moveTo(mm(cfg.x), mm(cfg.y + cfg.h));
    ctx.lineTo(mm(cfg.x + cfg.w), mm(cfg.y + cfg.h));
    ctx.stroke();

    // Circular white badge + real BKMA logo
    const lcx = cfg.logoCx;
    const lcy = cfg.y + cfg.h / 2;
    const lr = cfg.logoR;

    ctx.beginPath();
    ctx.arc(mm(lcx), mm(lcy), mm(lr + 0.6), 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    if (logoImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(mm(lcx), mm(lcy), mm(lr), 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(logoImg, mm(lcx - lr), mm(lcy - lr), mm(lr * 2), mm(lr * 2));
      ctx.restore();
    } else {
      drawCenterText(ctx, 'BKMA', lcx, lcy, lr * 0.72, '#004AAD', 700, FONT_HEADING);
    }

    // Header Titles
    drawLeftText(ctx, 'BAANKRUMOD PRE-TEST 2027', cfg.titleX, cfg.y + cfg.h * 0.36, cfg.titleSize, '#FFFFFF', 700, FONT_HEADING);
    drawLeftText(ctx, cfg.subtitle, cfg.titleX, cfg.y + cfg.h * 0.72, cfg.subSize, '#E0F2FE', 500, FONT_HEADING);

    // Right size tag pill (white fill, dark navy border, centered text)
    const tagX = cfg.x + cfg.w - cfg.tagW - 3.5;
    const tagY = cfg.y + (cfg.h - cfg.tagH) / 2;
    fillStrokeRoundRect(ctx, tagX, tagY, cfg.tagW, cfg.tagH, 1.4, '#FFFFFF', '#072448', 0.35);
    drawCenterText(ctx, cfg.tagText, tagX + cfg.tagW / 2, tagY + cfg.tagH / 2, cfg.tagFontSize, '#072448', 700, FONT_HEADING);
  }

  /* Draw Locked OMR 6-Digit Hero + 6x10 Vector Bubble Grid */
  function drawOmrBlock(ctx, code, box) {
    const digits = String(code || '').padStart(6, '0').slice(0, 6).split('');

    // Outer solid border
    fillStrokeRoundRect(ctx, box.x, box.y, box.w, box.h, 1.8, '#FFFFFF', '#072448', 0.5);

    // Top Exam Code Hero Highlight Box
    const heroTopPad = typeof box.heroTopPad === 'number' ? box.heroTopPad : 2.2;
    const heroX = box.x + 2.4;
    const heroY = box.y + heroTopPad;
    const heroW = box.w - 4.8;
    const heroH = box.heroH;
    fillStrokeRoundRect(ctx, heroX, heroY, heroW, heroH, 1.5, '#EEF5FC', '#004AAD', 0.45);

    drawCenterText(
      ctx,
      'เลขประจำตัวสอบ 6 หลัก (ไกด์ฝน OMR)',
      heroX + heroW / 2,
      heroY + heroH * 0.27,
      box.heroLabelSize,
      '#004AAD',
      600,
      FONT_HEADING
    );

    // Draw spaced big bold 6 digits individually so spacing is 100% locked
    const digitSpan = Math.min(heroW - 10, box.heroDigitStep * 5);
    const digitStartX = heroX + (heroW - digitSpan) / 2;
    const digitStepX = digitSpan / 5;
    for (let i = 0; i < 6; i += 1) {
      drawCenterDigit(
        ctx,
        digits[i],
        digitStartX + i * digitStepX,
        heroY + heroH * 0.71,
        box.heroDigitSize,
        '#072448',
        700
      );
    }

    // Column grid coordinates
    const gridGap = typeof box.gridGap === 'number' ? box.gridGap : 1.8;
    const colHeaderGap = typeof box.colHeaderGap === 'number' ? box.colHeaderGap : 3.0;
    const ruleGap = typeof box.ruleGap === 'number' ? box.ruleGap : 1.4;
    const gridBottomPad = typeof box.gridBottomPad === 'number' ? box.gridBottomPad : 1.0;
    const legendBottomPad = typeof box.legendBottomPad === 'number' ? box.legendBottomPad : 2.3;

    const gridTop = heroY + heroH + gridGap;
    const colStart = box.x + box.colOffsetLeft;
    const colStep = box.colStep;

    // Column labels ("หลัก 1".."หลัก 6") + 6 colored digit boxes
    const dBoxW = box.digitBoxW;
    const dBoxH = box.digitBoxH;
    const dBoxY = gridTop + colHeaderGap;

    for (let col = 0; col < 6; col += 1) {
      const cx = colStart + col * colStep;
      drawCenterText(ctx, 'หลัก ' + (col + 1), cx, gridTop + 1.15, box.colHeaderSize, '#334155', 600, FONT_HEADING);
      fillStrokeRoundRect(ctx, cx - dBoxW / 2, dBoxY, dBoxW, dBoxH, 1.2, DIGIT_COLORS[col], '#072448', 0.3);
      drawCenterDigit(ctx, digits[col], cx, dBoxY + dBoxH / 2, box.digitBoxFontSize, '#FFFFFF', 700);
    }

    // Horizontal rule under digit boxes
    const ruleY = dBoxY + dBoxH + ruleGap;
    ctx.strokeStyle = '#072448';
    ctx.lineWidth = mm(0.32);
    ctx.beginPath();
    ctx.moveTo(mm(box.x + 3.2), mm(ruleY));
    ctx.lineTo(mm(box.x + box.w - 3.2), mm(ruleY));
    ctx.stroke();

    // Vertical column guides
    const rowStart = ruleY + box.rowTopPad;
    const rowStep = box.rowStep;
    const gridBottom = rowStart + 9 * rowStep + box.bubbleR + gridBottomPad;

    for (let col = 0; col < 5; col += 1) {
      const divX = colStart + col * colStep + colStep / 2;
      ctx.save();
      ctx.strokeStyle = col === 2 ? '#94A3B8' : '#E2E8F0';
      ctx.lineWidth = mm(0.25);
      if (col === 2) {
        ctx.setLineDash([mm(0.8), mm(0.8)]);
      }
      ctx.beginPath();
      ctx.moveTo(mm(divX), mm(ruleY + 0.3));
      ctx.lineTo(mm(divX), mm(gridBottom));
      ctx.stroke();
      ctx.restore();
    }

    // 10 Rows (0..9)
    for (let num = 0; num <= 9; num += 1) {
      const cy = rowStart + num * rowStep;
      drawCenterDigit(ctx, String(num), box.x + 4.4, cy, box.rowIdxSize, '#475569', 600);

      for (let col = 0; col < 6; col += 1) {
        const cx = colStart + col * colStep;
        const isFilled = digits[col] === String(num);

        ctx.beginPath();
        ctx.arc(mm(cx), mm(cy), mm(box.bubbleR), 0, Math.PI * 2);
        if (isFilled) {
          ctx.fillStyle = '#072448';
          ctx.fill();
          ctx.strokeStyle = '#072448';
          ctx.lineWidth = mm(0.35);
          ctx.stroke();
          drawCenterDigit(ctx, String(num), cx, cy, box.bubbleFontSize, '#FFFFFF', 700);
        } else {
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = mm(0.28);
          ctx.stroke();
          drawCenterDigit(ctx, String(num), cx, cy, box.bubbleFontSize, '#334155', 500);
        }
      }
    }

    // Legend note centered cleanly at bottom of OMR box (guaranteed clear of Row 9)
    drawCenterText(
      ctx,
      box.legendText,
      box.x + box.w / 2,
      box.y + box.h - legendBottomPad,
      box.legendSize,
      '#334155',
      500,
      FONT_BODY
    );
  }

  /* Diagonal Red Stamp Watermark for Withdrawn Students (-14deg, Double Border) */
  function drawWithdrawnStamp(ctx, cfg) {
    ctx.save();
    roundedRectPath(ctx, cfg.clipX, cfg.clipY, cfg.clipW, cfg.clipH, cfg.clipR);
    ctx.clip();

    ctx.translate(mm(cfg.cx), mm(cfg.cy));
    ctx.rotate(-14 * Math.PI / 180);

    const hw = cfg.w / 2;
    const hh = cfg.h / 2;

    // Translucent wash + bold red double border (keeps underlying details readable)
    fillStrokeRoundRect(ctx, -hw, -hh, cfg.w, cfg.h, 3.0, 'rgba(255, 255, 255, 0.78)', 'rgba(220, 38, 38, 0.88)', 0.95);
    strokeRoundRect(ctx, -hw + 1.35, -hh + 1.35, cfg.w - 2.7, cfg.h - 2.7, 2.0, 'rgba(220, 38, 38, 0.56)', 0.35);

    drawCenterText(ctx, 'สละสิทธิ์', 0, -hh * 0.24, cfg.mainSize, 'rgba(220, 38, 38, 0.92)', 700, FONT_HEADING);
    drawCenterText(ctx, 'WITHDRAWN · ยกเลิกสิทธิ์เข้าสอบ', 0, hh * 0.44, cfg.subSize, 'rgba(185, 28, 28, 0.9)', 600, FONT_HEADING);

    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     TEMPLATE 1: A5 Admit Card (Locked 186mm x 134mm -> Top Half of A4)
     ------------------------------------------------------------------------ */
  function renderA5Canvas(student, logoImg) {
    const W = 186;
    const H = 134;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(mm(W));
    canvas.height = Math.round(mm(H));
    const ctx = canvas.getContext('2d');
    const info = student.decoded;

    // White sheet background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer dashed cut/fold border
    ctx.save();
    ctx.setLineDash([mm(1.5), mm(1.2)]);
    strokeRoundRect(ctx, 0.5, 0.5, W - 1, H - 1, 0.5, '#64748B', 0.35);
    ctx.restore();

    // Top cut guide label
    drawScissorsIcon(ctx, 2.8, 1.6, 3.0, '#475569');
    drawLeftText(ctx, 'แนวตัด / พับครึ่งด้านบนของกระดาษ A4 (ขนาด A5 · กว้าง 186 มม.)', 6.8, 3.2, 2.45, '#475569', 500, FONT_HEADING);
    drawRightText(ctx, 'BAANKRUMOD PRE-TEST 2027', W - 2.8, 3.2, 2.45, '#475569', 600, FONT_HEADING);

    // Inner Card Frame
    const cardX = 3.0;
    const cardY = 5.8;
    const cardW = W - 6.0; // 180mm
    const cardH = H - 8.6; // 125.4mm
    fillRoundRect(ctx, cardX, cardY, cardW, cardH, 2.4, '#FFFFFF');

    // Header Band (14.5mm tall)
    drawHeaderBand(ctx, {
      x: cardX,
      y: cardY,
      w: cardW,
      h: 14.5,
      r: 2.2,
      logoCx: cardX + 9.2,
      logoR: 4.8,
      titleX: cardX + 16.8,
      titleSize: 4.1,
      subSize: 2.65,
      subtitle: 'บัตรประจำตัวสอบ · EXAMINATION ADMIT CARD',
      tagW: 19,
      tagH: 6.6,
      tagText: 'ขนาด A5',
      tagFontSize: 2.8
    }, logoImg);

    // Gold Session Ribbon (8.2mm tall)
    const ribY = cardY + 14.5;
    const ribH = 8.2;
    ctx.fillStyle = '#FDF6E7';
    ctx.fillRect(mm(cardX), mm(ribY), mm(cardW), mm(ribH));
    ctx.strokeStyle = '#B87D14';
    ctx.lineWidth = mm(0.5);
    ctx.beginPath();
    ctx.moveTo(mm(cardX), mm(ribY + ribH));
    ctx.lineTo(mm(cardX + cardW), mm(ribY + ribH));
    ctx.stroke();

    // Auto-sized gold session pill (perfect vertical center!)
    setFont(ctx, 700, 2.65, FONT_HEADING);
    const pillPadX = 2.6;
    const pillW = (ctx.measureText(info.roundShort).width / PX_PER_MM) + pillPadX * 2;
    const pillX = cardX + 3.2;
    const pillY = ribY + 1.5;
    const pillH = 5.2;
    fillStrokeRoundRect(ctx, pillX, pillY, pillW, pillH, 1.2, '#B87D14', '#7A5109', 0.25);
    drawCenterText(ctx, info.roundShort, pillX + pillW / 2, pillY + pillH / 2, 2.6, '#FFFFFF', 700, FONT_HEADING);

    drawLeftText(ctx, info.examDateFull, pillX + pillW + 2.6, ribY + ribH / 2, 2.85, '#072448', 600, FONT_HEADING);
    drawRightText(ctx, 'รูปแบบ: ' + student.mode, cardX + cardW - 3.5, ribY + ribH / 2, 2.85, '#072448', 600, FONT_HEADING);

    // Left Column (x = 6.2mm, w = 104mm)
    const lx = cardX + 3.2;
    const lw = 104.2;

    // 1) Student Identity Box
    const stuY = ribY + ribH + 2.6;
    const stuH = 15.2;
    fillStrokeRoundRect(ctx, lx, stuY, lw, stuH, 1.6, '#F8FAFC', '#94A3B8', 0.35);

    // Right badges inside Student Box
    const seatW = 19.5;
    const gradeW = 12.0;
    const badgeH = 5.6;
    const badgeY = stuY + 2.4;
    const seatX = lx + lw - seatW - 2.6;
    const gradeX = seatX - gradeW - 1.8;

    fillStrokeRoundRect(ctx, gradeX, badgeY, gradeW, badgeH, 1.2, '#FFFFFF', '#072448', 0.35);
    drawCenterText(ctx, student.level, gradeX + gradeW / 2, badgeY + badgeH / 2, 2.75, '#072448', 700, FONT_HEADING);

    fillStrokeRoundRect(ctx, seatX, badgeY, seatW, badgeH, 1.2, '#FFFFFF', '#072448', 0.35);
    drawCenterText(ctx, 'ที่นั่ง ' + info.seatNo, seatX + seatW / 2, badgeY + badgeH / 2, 2.65, '#072448', 700, FONT_HEADING);

    // Student TH & EN Name (auto-fit so it never touches badges)
    const nameMaxW = (gradeX - (lx + 3.0)) - 2.0;
    drawFitLeftText(ctx, student.fullNameTh, lx + 3.0, stuY + 5.6, nameMaxW, 4.1, 2.8, '#072448', 700, FONT_HEADING);
    if (student.nameEn) {
      drawFitLeftText(ctx, student.nameEn, lx + 3.0, stuY + 11.4, lw - 6.0, 2.85, 2.2, '#334155', 600, FONT_BODY);
    }

    // 2) Venue & Schedule Box
    const venY = stuY + stuH + 2.2;
    const venH = 22.0;
    fillStrokeRoundRect(ctx, lx, venY, lw, venH, 1.6, '#FFFFFF', '#94A3B8', 0.35);
    drawLeftText(ctx, 'สถานที่สอบและกำหนดการ', lx + 3.0, venY + 3.6, 2.85, '#072448', 700, FONT_HEADING);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = mm(0.25);
    ctx.beginPath();
    ctx.moveTo(mm(lx + 2.8), mm(venY + 6.0));
    ctx.lineTo(mm(lx + lw - 2.8), mm(venY + 6.0));
    ctx.stroke();

    const lbl1 = info.isOnline ? 'ช่องทาง:' : 'สถานที่:';
    if (student.isTransferred) {
      drawLeftText(ctx, lbl1, lx + 3.0, venY + 8.9, 2.7, '#072448', 700, FONT_HEADING);
      drawFitLeftText(ctx, info.venueName, lx + 16.5, venY + 8.9, lw - 19.5, 2.75, 2.1, '#0F172A', 600, FONT_BODY);

      drawLeftText(ctx, 'หมายเหตุ:', lx + 3.0, venY + 12.9, 2.7, '#072448', 700, FONT_HEADING);
      drawFitLeftText(ctx, info.venueNote, lx + 17.8, venY + 12.9, lw - 20.5, 2.6, 2.0, '#334155', 400, FONT_BODY);

      // Compact amber-brown transfer alert strip inside existing Venue box (zero vertical shift)
      const trX = lx + 2.8;
      const trY = venY + 15.7;
      const trW = lw - 5.6;
      const trH = 4.9;
      fillStrokeRoundRect(ctx, trX, trY, trW, trH, 1.0, '#FEF6E4', '#B87D14', 0.3);
      drawFitLeftText(
        ctx,
        'หมายเหตุ: ' + (student.transferNote || (student.isLevelChanged ? 'เปลี่ยนระดับชั้นการสอบแล้ว' : 'ย้ายรูปแบบการสอบแล้ว')),
        trX + 2.0,
        trY + trH / 2,
        trW - 4.0,
        2.55,
        1.95,
        '#9A6700',
        700,
        FONT_HEADING
      );
    } else {
      drawLeftText(ctx, lbl1, lx + 3.0, venY + 9.4, 2.75, '#072448', 700, FONT_HEADING);
      setFont(ctx, 500, 2.85, FONT_BODY);
      const venLines1 = wrapLines(ctx, info.venueName, lw - 19.5);
      drawLeftText(ctx, venLines1[0] || '', lx + 16.5, venY + 9.4, 2.85, '#0F172A', 600, FONT_BODY);

      drawLeftText(ctx, 'หมายเหตุ:', lx + 3.0, venY + 14.2, 2.75, '#072448', 700, FONT_HEADING);
      setFont(ctx, 400, 2.75, FONT_BODY);
      const venLines2 = wrapLines(ctx, info.venueNote, lw - 20.5);
      for (let i = 0; i < Math.min(venLines2.length, 2); i += 1) {
        drawLeftText(ctx, venLines2[i], lx + 17.8, venY + 14.2 + i * 4.0, 2.75, '#334155', 400, FONT_BODY);
      }
    }

    // 3) Timetable Box
    const ttY = venY + venH + 2.2;
    const ttH = 24.4;
    fillStrokeRoundRect(ctx, lx, ttY, lw, ttH, 1.6, '#FFFFFF', '#94A3B8', 0.35);
    drawLeftText(ctx, 'ตารางเวลาสอบย่อย', lx + 3.0, ttY + 3.6, 2.85, '#072448', 700, FONT_HEADING);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = mm(0.25);
    ctx.beginPath();
    ctx.moveTo(mm(lx + 2.8), mm(ttY + 6.0));
    ctx.lineTo(mm(lx + lw - 2.8), mm(ttY + 6.0));
    ctx.stroke();

    for (let r = 0; r < info.timetable.length; r += 1) {
      const rowY = ttY + 9.4 + r * 5.4;
      drawLeftText(ctx, info.timetable[r].time, lx + 3.0, rowY, 2.65, '#072448', 700, FONT_HEADING);
      drawFitLeftText(ctx, info.timetable[r].detail, lx + 31.0, rowY, lw - 33.5, 2.75, 2.2, '#0F172A', 400, FONT_BODY);
      if (r < info.timetable.length - 1) {
        ctx.save();
        ctx.setLineDash([mm(0.6), mm(0.8)]);
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = mm(0.22);
        ctx.beginPath();
        ctx.moveTo(mm(lx + 2.8), mm(rowY + 2.8));
        ctx.lineTo(mm(lx + lw - 2.8), mm(rowY + 2.8));
        ctx.stroke();
        ctx.restore();
      }
    }

    // 4) Packing Checklist Box
    const chkY = ttY + ttH + 2.2;
    const chkH = (cardY + cardH - 2.8) - chkY; // fills cleanly to bottom margin
    fillStrokeRoundRect(ctx, lx, chkY, lw, chkH, 1.6, '#FFFFFF', '#94A3B8', 0.35);
    drawCheckSquareIcon(ctx, lx + 2.8, chkY + 1.8, 3.4, '#072448');
    drawLeftText(ctx, 'เช็กลิสต์จัดกระเป๋าก่อนเข้าสอบ', lx + 7.2, chkY + 3.6, 2.85, '#072448', 700, FONT_HEADING);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = mm(0.25);
    ctx.beginPath();
    ctx.moveTo(mm(lx + 2.8), mm(chkY + 6.0));
    ctx.lineTo(mm(lx + lw - 2.8), mm(chkY + 6.0));
    ctx.stroke();

    const a5Checklist = info.isOnline
      ? [
          'อุปกรณ์สำหรับทำข้อสอบออนไลน์และอินเทอร์เน็ตที่เสถียร พร้อมชาร์จแบตเตอรี่ให้เต็ม',
          'บัตรประจำตัวสอบใบนี้สำหรับตรวจสอบรหัสสอบ 6 หลักให้ถูกต้องก่อนส่งคำตอบ',
          'ปากกา ดินสอ 2B ยางลบ และกระดาษทดสำหรับคำนวณระหว่างทำข้อสอบ',
          'จัดส่งข้อสอบให้ในไลน์กลุ่มสอบ PRE-TEST ก่อนเวลาสอบ 5 - 10 นาที'
        ]
      : [
          'แต่งกายชุดนักเรียน · เตรียมปากกา ดินสอ 2B ยางลบ และบัตรประจำตัวสอบใบนี้',
          'นำโทรศัพท์มือถือ/นาฬิกาเข้าห้องสอบได้ (ปิดสัญญาณและปิดเสียงขณะสอบ) · ไม่นำของมีค่าเข้าห้องสอบ',
          'มีของว่างและเครื่องดื่มเตรียมให้น้องระหว่างสอบ (แนะนำให้ทานอาหารมาก่อนเข้าร่วมกิจกรรม)',
          'ไม่อนุญาตผู้ปกครองเข้าห้องสอบ (ชมบูธ/รอหน้างานได้) · สแกนบัตรจอดรถฟรี 12 ชม. (11.00–19.00 น.)'
        ];

    const itemSpacing = (chkH - 8.2) / 4;
    for (let i = 0; i < a5Checklist.length; i += 1) {
      const cy = chkY + 8.8 + i * itemSpacing;
      fillStrokeRoundRect(ctx, lx + 3.2, cy - 1.5, 3.0, 3.0, 0.5, '#FFFFFF', '#072448', 0.35);
      drawFitLeftText(ctx, a5Checklist[i], lx + 8.0, cy, lw - 10.5, 2.75, 2.2, '#0F172A', 500, FONT_BODY);
    }

    // Right Column (x = 113.4mm, w = 66.4mm)
    const rx = lx + lw + 3.0;
    const rw = (cardX + cardW - 3.2) - rx;
    const omrH = 82.8;

    drawOmrBlock(ctx, student.code, {
      x: rx,
      y: stuY,
      w: rw,
      h: omrH,
      heroH: 14.8,
      heroLabelSize: 2.55,
      heroDigitSize: 6.4,
      heroDigitStep: 9.0,
      colOffsetLeft: 11.4,
      colStep: 9.6,
      colHeaderSize: 2.15,
      digitBoxW: 6.8,
      digitBoxH: 5.8,
      digitBoxFontSize: 3.8,
      rowTopPad: 2.8,
      rowStep: 4.5,
      rowIdxSize: 2.35,
      bubbleR: 1.75,
      bubbleFontSize: 2.2,
      legendSize: 2.25,
      legendText: 'วงกลมทึบ = ตำแหน่งที่ต้องฝนด้วยดินสอ 2B ให้เข้มเต็มวง'
    });

    // Bottom Right Contact Footer Box
    const footY = stuY + omrH + 2.2;
    const footH = (cardY + cardH - 2.8) - footY;
    fillStrokeRoundRect(ctx, rx, footY, rw, footH, 1.6, '#F8FAFC', '#94A3B8', 0.35);
    drawCenterText(ctx, 'Baankrumod Academy', rx + rw / 2, footY + footH * 0.35, 2.85, '#072448', 700, FONT_HEADING);
    drawCenterText(ctx, 'LINE: @bkma · โทร 099 195 5939, 092 716 1434', rx + rw / 2, footY + footH * 0.72, 2.55, '#1E293B', 500, FONT_BODY);

    if (student.isWithdrawn) {
      drawWithdrawnStamp(ctx, {
        clipX: cardX,
        clipY: cardY,
        clipW: cardW,
        clipH: cardH,
        clipR: 2.4,
        cx: cardX + cardW / 2,
        cy: cardY + cardH * 0.54,
        w: 96,
        h: 31,
        mainSize: 11.2,
        subSize: 3.7
      });
    }

    // Outer solid card stroke on top so corners stay ultra-sharp
    strokeRoundRect(ctx, cardX, cardY, cardW, cardH, 2.4, '#072448', 0.55);

    return { canvas: canvas, widthMm: W, heightMm: H };
  }

  /* ------------------------------------------------------------------------
     TEMPLATE 2: Full A4 Admit Card (Locked 190mm x 277mm -> 1 Full Sheet A4)
     Includes complete 12-item official exam rules, schedule, checklist & OMR
     ------------------------------------------------------------------------ */
  function renderA4Canvas(student, logoImg) {
    const W = 190;
    const H = 277;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(mm(W));
    canvas.height = Math.round(mm(H));
    const ctx = canvas.getContext('2d');
    const info = student.decoded;

    // White sheet background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top document reference line
    drawLeftText(ctx, 'เอกสารบัตรประจำตัวผู้เข้าสอบขนาด A4 เต็มแผ่น · BAANKRUMOD PRE-TEST 2027', 2.0, 2.5, 2.45, '#475569', 500, FONT_HEADING);
    drawRightText(ctx, 'เช็กรหัสสอบ: https://bkmapretest-check.com/', W - 2.0, 2.5, 2.45, '#004AAD', 600, FONT_HEADING);

    // Inner Card Frame (187mm x 270.3mm -> bottom at 275.5mm)
    const cardX = 1.5;
    const cardY = 5.2;
    const cardW = W - 3.0; // 187.0mm
    const cardH = H - 6.7; // 270.3mm
    fillRoundRect(ctx, cardX, cardY, cardW, cardH, 2.6, '#FFFFFF');

    // 1) Header Band (16.8mm tall -> ends at 22.0mm)
    drawHeaderBand(ctx, {
      x: cardX,
      y: cardY,
      w: cardW,
      h: 16.8,
      r: 2.5,
      logoCx: cardX + 10.5,
      logoR: 5.5,
      titleX: cardX + 19.0,
      titleSize: 4.7,
      subSize: 2.85,
      subtitle: 'บัตรประจำตัวผู้เข้าสอบ · EXAMINATION ADMIT CARD',
      tagW: 21.0,
      tagH: 7.2,
      tagText: 'ขนาด A4',
      tagFontSize: 3.0
    }, logoImg);

    // 2) Gold Session Ribbon (8.8mm tall -> ends at 30.8mm)
    const ribY = cardY + 16.8;
    const ribH = 8.8;
    ctx.fillStyle = '#FDF6E7';
    ctx.fillRect(mm(cardX), mm(ribY), mm(cardW), mm(ribH));
    ctx.strokeStyle = '#B87D14';
    ctx.lineWidth = mm(0.5);
    ctx.beginPath();
    ctx.moveTo(mm(cardX), mm(ribY + ribH));
    ctx.lineTo(mm(cardX + cardW), mm(ribY + ribH));
    ctx.stroke();

    setFont(ctx, 700, 2.8, FONT_HEADING);
    const pillPadX = 2.8;
    const pillW = (ctx.measureText(info.roundShort).width / PX_PER_MM) + pillPadX * 2;
    const pillX = cardX + 3.6;
    const pillY = ribY + 1.6;
    const pillH = 5.6;
    fillStrokeRoundRect(ctx, pillX, pillY, pillW, pillH, 1.3, '#B87D14', '#7A5109', 0.25);
    drawCenterText(ctx, info.roundShort, pillX + pillW / 2, pillY + pillH / 2, 2.75, '#FFFFFF', 700, FONT_HEADING);

    drawLeftText(ctx, info.examDateFull, pillX + pillW + 3.0, ribY + ribH / 2, 3.0, '#072448', 600, FONT_HEADING);
    drawRightText(ctx, 'รูปแบบ: ' + student.mode, cardX + cardW - 3.8, ribY + ribH / 2, 3.0, '#072448', 600, FONT_HEADING);

    // 3) Full-Width Student Identity Box (y = 33.8..51.3mm, h = 17.5mm)
    const bx = cardX + 3.5; // 5.0mm
    const bw = cardW - 7.0; // 180.0mm
    const stuY = ribY + ribH + 3.0;
    const stuH = 17.5;
    fillStrokeRoundRect(ctx, bx, stuY, bw, stuH, 1.8, '#F8FAFC', '#94A3B8', 0.35);

    // Right badges inside Student Box: Grade, Seat, Dress Code
    const dressText = info.dressCode || (info.isOnline ? 'สอบออนไลน์ที่บ้าน' : 'แต่งกายชุดนักเรียน');
    setFont(ctx, 700, 2.65, FONT_HEADING);
    const dressW = Math.min(44, (ctx.measureText(dressText).width / PX_PER_MM) + 6.0);
    const seatW = 22.0;
    const gradeW = 14.0;
    const badgeH = 6.2;
    const badgeY = stuY + (stuH - badgeH) / 2;
    const dressX = bx + bw - dressW - 3.2;
    const seatX = dressX - seatW - 2.2;
    const gradeX = seatX - gradeW - 2.2;

    fillStrokeRoundRect(ctx, gradeX, badgeY, gradeW, badgeH, 1.3, '#FFFFFF', '#072448', 0.38);
    drawCenterText(ctx, student.level, gradeX + gradeW / 2, badgeY + badgeH / 2, 2.95, '#072448', 700, FONT_HEADING);

    fillStrokeRoundRect(ctx, seatX, badgeY, seatW, badgeH, 1.3, '#FFFFFF', '#072448', 0.38);
    drawCenterText(ctx, 'ที่นั่ง ' + info.seatNo, seatX + seatW / 2, badgeY + badgeH / 2, 2.85, '#072448', 700, FONT_HEADING);

    fillStrokeRoundRect(ctx, dressX, badgeY, dressW, badgeH, 1.3, '#EEF5FC', '#004AAD', 0.32);
    drawCenterText(ctx, dressText, dressX + dressW / 2, badgeY + badgeH / 2, 2.65, '#004AAD', 700, FONT_HEADING);

    const nameMaxW = (gradeX - (bx + 3.6)) - 2.5;
    drawFitLeftText(ctx, student.fullNameTh, bx + 3.6, stuY + 6.4, nameMaxW, 4.7, 3.1, '#072448', 700, FONT_HEADING);
    if (student.nameEn) {
      drawFitLeftText(ctx, student.nameEn, bx + 3.6, stuY + 13.0, nameMaxW, 3.05, 2.3, '#334155', 600, FONT_BODY);
    }

    // 4) Middle 2-Column Area (y = 54.3..154.3mm, h = 100.0mm)
    const midY = stuY + stuH + 3.0; // 54.3mm
    const midH = 100.0;
    const lx = bx; // 5.0mm
    const lw = 105.0;
    const rx = lx + lw + 3.0; // 113.0mm
    const rw = (bx + bw) - rx; // 72.0mm

    // 4A) Venue & Dress Code Box (29.0mm tall -> ends at 83.3mm)
    const venY = midY;
    const venH = 29.0;
    fillStrokeRoundRect(ctx, lx, venY, lw, venH, 1.8, '#FFFFFF', '#94A3B8', 0.35);
    drawLeftText(ctx, 'สถานที่สอบและการแต่งกาย', lx + 3.2, venY + 3.8, 2.95, '#072448', 700, FONT_HEADING);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = mm(0.25);
    ctx.beginPath();
    ctx.moveTo(mm(lx + 3.0), mm(venY + 6.4));
    ctx.lineTo(mm(lx + lw - 3.0), mm(venY + 6.4));
    ctx.stroke();

    const lblVenue = info.isOnline ? 'ช่องทาง:' : 'สถานที่:';
    const lblDress = info.isOnline ? 'รับข้อสอบ:' : 'การแต่งกาย:';
    const valDress = info.isOnline
      ? 'จัดส่งข้อสอบในไลน์กลุ่มสอบ PRE-TEST ก่อนเวลาสอบ 5 - 10 นาที'
      : 'แต่งกายชุดนักเรียน (ห้องประชุมใหญ่ Free Seating เข้าก่อนนั่งก่อน)';

    if (student.isTransferred) {
      drawLeftText(ctx, lblVenue, lx + 3.2, venY + 9.6, 2.75, '#072448', 700, FONT_HEADING);
      drawFitLeftText(ctx, info.venueName, lx + 20.5, venY + 9.6, lw - 23.5, 2.85, 2.15, '#0F172A', 600, FONT_BODY);

      drawLeftText(ctx, lblDress, lx + 3.2, venY + 14.0, 2.75, '#072448', 700, FONT_HEADING);
      drawFitLeftText(ctx, valDress, lx + 20.5, venY + 14.0, lw - 23.5, 2.7, 2.05, '#0F172A', 500, FONT_BODY);

      drawLeftText(ctx, 'หมายเหตุ:', lx + 3.2, venY + 18.4, 2.75, '#072448', 700, FONT_HEADING);
      drawFitLeftText(ctx, info.venueNote, lx + 20.5, venY + 18.4, lw - 23.5, 2.65, 2.0, '#334155', 400, FONT_BODY);

      // Compact amber-brown transfer alert strip inside Venue box (zero vertical shift)
      const trX = lx + 3.0;
      const trY = venY + 21.8;
      const trW = lw - 6.0;
      const trH = 5.4;
      fillStrokeRoundRect(ctx, trX, trY, trW, trH, 1.1, '#FEF6E4', '#B87D14', 0.32);
      drawFitLeftText(
        ctx,
        'หมายเหตุ: ' + (student.transferNote || (student.isLevelChanged ? 'เปลี่ยนระดับชั้นการสอบแล้ว' : 'ย้ายรูปแบบการสอบแล้ว')),
        trX + 2.2,
        trY + trH / 2,
        trW - 4.4,
        2.65,
        2.0,
        '#9A6700',
        700,
        FONT_HEADING
      );
    } else {
      drawLeftText(ctx, lblVenue, lx + 3.2, venY + 10.4, 2.85, '#072448', 700, FONT_HEADING);
      drawFitLeftText(ctx, info.venueName, lx + 21.0, venY + 10.4, lw - 24.0, 2.95, 2.2, '#0F172A', 600, FONT_BODY);

      drawLeftText(ctx, lblDress, lx + 3.2, venY + 15.8, 2.85, '#072448', 700, FONT_HEADING);
      drawFitLeftText(ctx, valDress, lx + 21.0, venY + 15.8, lw - 24.0, 2.8, 2.1, '#0F172A', 500, FONT_BODY);

      drawLeftText(ctx, 'หมายเหตุ:', lx + 3.2, venY + 21.4, 2.85, '#072448', 700, FONT_HEADING);
      setFont(ctx, 400, 2.75, FONT_BODY);
      const venLines = wrapLines(ctx, info.venueNote, lw - 24.0);
      for (let i = 0; i < Math.min(venLines.length, 2); i += 1) {
        drawLeftText(ctx, venLines[i], lx + 21.0, venY + 21.4 + i * 4.0, 2.75, '#334155', 400, FONT_BODY);
      }
    }

    // 4B) Official Registration & Exam Timetable Box (34.4mm tall -> ends at 120.5mm)
    const ttY = venY + venH + 2.8;
    const ttH = 34.4;
    fillStrokeRoundRect(ctx, lx, ttY, lw, ttH, 1.8, '#FFFFFF', '#94A3B8', 0.35);
    drawLeftText(ctx, 'กำหนดการเวลาลงทะเบียนและเวลาสอบ', lx + 3.2, ttY + 3.8, 2.95, '#072448', 700, FONT_HEADING);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = mm(0.25);
    ctx.beginPath();
    ctx.moveTo(mm(lx + 3.0), mm(ttY + 6.4));
    ctx.lineTo(mm(lx + lw - 3.0), mm(ttY + 6.4));
    ctx.stroke();

    const a4Rows = info.a4Timetable || info.timetable;
    const rowCount = Math.min(a4Rows.length, 4);
    const ttRowStep = rowCount > 0 ? (ttH - 8.4) / rowCount : 6.4;
    for (let r = 0; r < rowCount; r += 1) {
      const rowY = ttY + 10.2 + r * ttRowStep;
      drawFitLeftText(ctx, a4Rows[r].time, lx + 3.2, rowY, 27.5, 2.7, 2.15, '#072448', 700, FONT_HEADING);
      drawFitLeftText(ctx, a4Rows[r].detail, lx + 32.0, rowY, lw - 34.8, 2.75, 2.15, '#0F172A', 500, FONT_BODY);
      if (r < rowCount - 1) {
        ctx.save();
        ctx.setLineDash([mm(0.6), mm(0.8)]);
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = mm(0.22);
        ctx.beginPath();
        ctx.moveTo(mm(lx + 3.0), mm(rowY + ttRowStep / 2));
        ctx.lineTo(mm(lx + lw - 3.0), mm(rowY + ttRowStep / 2));
        ctx.stroke();
        ctx.restore();
      }
    }

    // 4C) Equipment & Preparation Checklist Box (31.0mm tall -> ends at 154.3mm)
    const chkY = ttY + ttH + 2.8;
    const chkH = (midY + midH) - chkY;
    fillStrokeRoundRect(ctx, lx, chkY, lw, chkH, 1.8, '#FFFFFF', '#94A3B8', 0.35);
    drawCheckSquareIcon(ctx, lx + 3.0, chkY + 2.0, 3.5, '#072448');
    drawLeftText(ctx, 'เช็กลิสต์อุปกรณ์และการเตรียมตัว', lx + 7.6, chkY + 3.8, 2.95, '#072448', 700, FONT_HEADING);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = mm(0.25);
    ctx.beginPath();
    ctx.moveTo(mm(lx + 3.0), mm(chkY + 6.4));
    ctx.lineTo(mm(lx + lw - 3.0), mm(chkY + 6.4));
    ctx.stroke();

    const a4Checklist = info.isOnline
      ? [
          'อุปกรณ์สำหรับทำข้อสอบออนไลน์และอินเทอร์เน็ตที่เสถียร พร้อมชาร์จแบตเตอรี่ให้เต็ม',
          'บัตรประจำตัวสอบใบนี้สำหรับตรวจสอบรหัสสอบ 6 หลักให้ถูกต้องก่อนส่งคำตอบ',
          'ปากกา ดินสอ 2B ยางลบ และกระดาษทดสำหรับคำนวณระหว่างทำข้อสอบ',
          'เข้าไลน์กลุ่มสอบ PRE-TEST รอรับข้อสอบก่อนเวลาสอบ 5 - 10 นาที'
        ]
      : [
          'เตรียมอุปกรณ์การสอบให้ครบถ้วน ได้แก่ ปากกา ดินสอ 2B ยางลบ',
          'จำรหัสประจำตัวผู้สอบ 6 หลัก (bkmapretest-check.com) และพกบัตรใบนี้มาในวันสอบ',
          'แต่งกายชุดนักเรียน และแนะนำให้ทานอาหารมาก่อนเข้าร่วมกิจกรรม',
          'โทรศัพท์มือถือ/นาฬิกา นำเข้าห้องสอบได้ โดยปิดสัญญาณและปิดเสียงขณะสอบ'
        ];

    const chkSpacing = (chkH - 8.4) / 4;
    for (let i = 0; i < a4Checklist.length; i += 1) {
      const cy = chkY + 9.4 + i * chkSpacing;
      fillStrokeRoundRect(ctx, lx + 3.4, cy - 1.5, 3.0, 3.0, 0.5, '#FFFFFF', '#072448', 0.35);
      drawFitLeftText(ctx, a4Checklist[i], lx + 8.2, cy, lw - 10.8, 2.75, 2.15, '#0F172A', 500, FONT_BODY);
    }

    // 4D) Right Column: Full-Height OMR Bubble Guide Box (100.0mm tall -> ends at 154.3mm)
    drawOmrBlock(ctx, student.code, {
      x: rx,
      y: midY,
      w: rw,
      h: midH,
      heroH: 16.4,
      heroLabelSize: 2.65,
      heroDigitSize: 6.8,
      heroDigitStep: 9.8,
      gridGap: 2.2,
      colHeaderGap: 3.4,
      ruleGap: 1.8,
      gridBottomPad: 1.4,
      legendBottomPad: 3.4,
      colOffsetLeft: 12.6,
      colStep: 10.4,
      colHeaderSize: 2.3,
      digitBoxW: 7.4,
      digitBoxH: 6.2,
      digitBoxFontSize: 4.0,
      rowTopPad: 3.4,
      rowStep: 5.3,
      rowIdxSize: 2.5,
      bubbleR: 2.05,
      bubbleFontSize: 2.45,
      legendSize: 2.35,
      legendText: 'วงกลมทึบ = ตำแหน่งที่ต้องฝนด้วยดินสอ 2B ให้เข้มเต็มวง'
    });

    // 5) Full-Width Official Rules & Day-of-Exam Details Box (y = 157.3..255.8mm, h = 98.5mm)
    const rulesY = midY + midH + 3.0; // 157.3mm
    const rulesH = 98.5;
    fillStrokeRoundRect(ctx, bx, rulesY, bw, rulesH, 2.0, '#FFFFFF', '#072448', 0.42);

    // Tinted Header Band inside Rules Box
    const rHeadH = 8.4;
    ctx.save();
    roundedRectPath(ctx, bx, rulesY, bw, rulesH, 2.0);
    ctx.clip();
    ctx.fillStyle = '#EEF5FC';
    ctx.fillRect(mm(bx), mm(rulesY), mm(bw), mm(rHeadH));
    ctx.restore();
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = mm(0.3);
    ctx.beginPath();
    ctx.moveTo(mm(bx), mm(rulesY + rHeadH));
    ctx.lineTo(mm(bx + bw), mm(rulesY + rHeadH));
    ctx.stroke();

    const rulesHeading = info.isOnline
      ? 'ข้อปฏิบัติและรายละเอียดสำคัญสำหรับการสอบออนไลน์ (BAANKRUMOD PRE-TEST 2027)'
      : 'ข้อปฏิบัติและรายละเอียดสำคัญในวันสอบสำหรับผู้เข้าสอบและผู้ปกครอง (ครบทั้ง 12 ข้อ)';
    drawLeftText(ctx, rulesHeading, bx + 3.4, rulesY + rHeadH / 2, 3.05, '#072448', 700, FONT_HEADING);

    const rules = info.officialRules || [
      { no: '1', title: 'จำรหัสประจำตัวผู้สอบ', detail: 'เช็กได้ที่ https://bkmapretest-check.com/' },
      { no: '2', title: 'แต่งกายชุดนักเรียน', detail: 'สวมชุดนักเรียนให้เรียบร้อยในวันสอบ' },
      { no: '3', title: 'สถานที่สอบ', detail: 'MCC Hall ชั้น 4 The Mall Ngamwongwan' },
      { no: '4', title: 'เวลาในการลงทะเบียน', detail: 'ป.4–ป.6 เวลา 09.45–10.30 น. · ม.1–ม.3 เวลา 15.00–15.30 น.' },
      { no: '5', title: 'เวลาในการสอบ', detail: 'ป.4–ป.6 เวลา 11.00–14.30 น. · ม.1–ม.3 เวลา 15.30–19.30 น.' },
      { no: '6', title: 'เตรียมอุปกรณ์การสอบให้ครบถ้วน', detail: 'ได้แก่ ปากกา ดินสอ 2B ยางลบ' },
      { no: '7', title: 'นำโทรศัพท์มือถือ นาฬิกา เข้าห้องสอบได้', detail: 'โดยปิดสัญญาณและปิดเสียงขณะสอบ' },
      { no: '8', title: 'ไม่นำสิ่งของมีค่าเข้าห้องสอบ', detail: 'หากนำมาต้องสามารถรับผิดชอบเองได้' },
      { no: '9', title: 'มีของว่างและเครื่องดื่มเตรียมให้น้องระหว่างสอบ', detail: 'แนะนำให้ทานอาหารมาก่อนเข้าร่วมกิจกรรม' },
      { no: '10', title: 'ภายหน้างานมีบูธกิจกรรมมากมาย', detail: 'สามารถร่วมชมบูธและกิจกรรมบริเวณหน้างานได้' },
      { no: '11', title: 'ไม่อนุญาตให้ผู้ปกครองเข้าห้องสอบ', detail: 'สามารถชมบูธกิจกรรมหรือรอน้องๆ ได้บริเวณหน้างาน' },
      { no: '12', title: 'สแกนบัตรจอดรถได้ที่หน้างาน', detail: 'เริ่มสแกนได้ตั้งแต่เวลา 11.00–19.00 น. (จอดฟรี 12 ชม.)' }
    ];

    const colMidX = bx + bw / 2; // 95.0mm
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = mm(0.28);
    ctx.beginPath();
    ctx.moveTo(mm(colMidX), mm(rulesY + rHeadH + 2.4));
    ctx.lineTo(mm(colMidX), mm(rulesY + rulesH - 2.4));
    ctx.stroke();

    const perCol = Math.ceil(rules.length / 2);
    const bodyTop = rulesY + rHeadH + 3.0;
    const bodyH = rulesH - rHeadH - 5.0;
    const slotH = bodyH / perCol;
    const leftColX = bx + 3.2;
    const rightColX = colMidX + 3.2;
    const colTextW = (bw / 2) - 13.5;

    for (let idx = 0; idx < rules.length; idx += 1) {
      const col = idx < perCol ? 0 : 1;
      const row = idx < perCol ? idx : idx - perCol;
      const cx0 = col === 0 ? leftColX : rightColX;
      const itemTop = bodyTop + row * slotH;
      const rule = rules[idx];

      // Numbered circular navy badge
      const badgeCx = cx0 + 2.7;
      const badgeCy = itemTop + 4.3;
      ctx.beginPath();
      ctx.arc(mm(badgeCx), mm(badgeCy), mm(2.6), 0, Math.PI * 2);
      ctx.fillStyle = '#072448';
      ctx.fill();
      drawCenterDigit(ctx, String(rule.no), badgeCx, badgeCy, 2.55, '#FFFFFF', 700);

      // Rule title + detail (wraps up to 2 lines safely inside slot)
      const textX = cx0 + 7.2;
      drawFitLeftText(ctx, rule.title, textX, itemTop + 2.8, colTextW, 2.9, 2.35, '#072448', 700, FONT_HEADING);
      setFont(ctx, 400, 2.6, FONT_BODY);
      const detailLines = wrapLines(ctx, rule.detail, colTextW);
      if (detailLines.length <= 1) {
        drawFitLeftText(ctx, rule.detail, textX, itemTop + 7.2, colTextW, 2.65, 2.15, '#334155', 500, FONT_BODY);
      } else {
        drawFitLeftText(ctx, detailLines[0], textX, itemTop + 6.9, colTextW, 2.5, 2.05, '#334155', 500, FONT_BODY);
        drawFitLeftText(ctx, detailLines.slice(1).join(' '), textX, itemTop + 10.5, colTextW, 2.5, 2.0, '#334155', 500, FONT_BODY);
      }

      if (row < perCol - 1) {
        ctx.save();
        ctx.setLineDash([mm(0.6), mm(0.9)]);
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = mm(0.22);
        ctx.beginPath();
        ctx.moveTo(mm(cx0), mm(itemTop + slotH - 1.1));
        ctx.lineTo(mm(cx0 + (bw / 2) - 6.4), mm(itemTop + slotH - 1.1));
        ctx.stroke();
        ctx.restore();
      }
    }

    // 6) Bottom Contact & Brand Footer Bar (y = 258.8..272.0mm, h = 13.2mm)
    const footY = rulesY + rulesH + 3.0; // 258.8mm
    const footH = (cardY + cardH - 3.5) - footY; // 13.2mm (bottom = 272.0mm, 3.5mm above inner border 275.5mm)
    fillStrokeRoundRect(ctx, bx, footY, bw, footH, 1.8, '#F8FAFC', '#94A3B8', 0.35);
    drawLeftText(ctx, 'Baankrumod Academy · โรงเรียนกวดวิชาสอบเข้า “อันดับ 1” 15 ปี ติดต่อกัน', bx + 3.6, footY + footH * 0.36, 2.85, '#072448', 700, FONT_HEADING);
    drawLeftText(ctx, 'LINE: @bkma · โทร 099 195 5939, 092 716 1434 · ตรวจสอบเลขประจำตัวสอบ: https://bkmapretest-check.com/', bx + 3.6, footY + footH * 0.72, 2.55, '#334155', 500, FONT_BODY);

    if (student.isWithdrawn) {
      drawWithdrawnStamp(ctx, {
        clipX: cardX,
        clipY: cardY,
        clipW: cardW,
        clipH: cardH,
        clipR: 2.6,
        cx: cardX + cardW / 2,
        cy: cardY + cardH * 0.44,
        w: 112,
        h: 36,
        mainSize: 13.0,
        subSize: 4.2
      });
    }

    // Outer solid card stroke on top so corners stay ultra-sharp
    strokeRoundRect(ctx, cardX, cardY, cardW, cardH, 2.6, '#072448', 0.58);

    return { canvas: canvas, widthMm: W, heightMm: H };
  }

  /* ------------------------------------------------------------------------
     Platform Helpers & Public API (iOS Safari, Android Chrome, LINE/FB WebView)
     ------------------------------------------------------------------------ */
  function isIOSDevice() {
    const ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function isInAppBrowser() {
    const ua = navigator.userAgent || '';
    return /\bLine\/|FBAN|FBAV|Instagram|MicroMessenger/i.test(ua);
  }

  function canSharePdf() {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function' || typeof File !== 'function') {
      return false;
    }
    try {
      const probe = new File([''], 'probe.pdf', { type: 'application/pdf' });
      return navigator.canShare({ files: [probe] });
    } catch (err) {
      return false;
    }
  }

  function releaseCanvas(canvas) {
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
  }

  async function buildPdfBlob(student, size) {
    const pdfSize = size === 'a5' ? 'a5' : 'a4';
    const [jsPDF, logoImg] = await Promise.all([
      loadJsPdf(),
      getLogoImage()
    ]);

    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const rendered = pdfSize === 'a5'
      ? renderA5Canvas(student, logoImg)
      : renderA4Canvas(student, logoImg);

    let imgData = '';
    try {
      imgData = rendered.canvas.toDataURL('image/png');
    } finally {
      releaseCanvas(rendered.canvas);
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const posX = (210 - rendered.widthMm) / 2;
    const posY = pdfSize === 'a4' ? (297 - rendered.heightMm) / 2 : 10;
    pdf.addImage(imgData, 'PNG', posX, posY, rendered.widthMm, rendered.heightMm, undefined, 'FAST');

    const filename = 'BAANKRUMOD-PRETEST2027-' + student.code + '-' + pdfSize.toUpperCase() + '.pdf';
    const blob = pdf.output('blob');
    return { blob: blob, filename: filename };
  }

  async function sharePdf(student, size) {
    const built = await buildPdfBlob(student, size);
    const pdfFile = new File([built.blob], built.filename, { type: 'application/pdf' });

    if (navigator.share && navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
      try {
        await navigator.share({
          files: [pdfFile],
          title: 'บัตรประจำตัวสอบ BAANKRUMOD PRE-TEST 2027',
          text: student.fullNameTh + ' (รหัสสอบ ' + student.code + ')'
        });
        return { shared: true };
      } catch (err) {
        if (err && err.name === 'AbortError') {
          return { cancelled: true };
        }
        throw err;
      }
    }
    return triggerBlobDownload(built.blob, built.filename);
  }

  function triggerBlobDownload(blob, filename) {
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Keep Blob URL alive long enough for iOS Safari / Android download manager
    setTimeout(function () {
      URL.revokeObjectURL(blobUrl);
    }, 60000);

    return { downloaded: true };
  }

  async function downloadPdf(student, size) {
    const built = await buildPdfBlob(student, size);

    // On iOS inside LINE/Facebook in-app WebView, <a download> is often blocked:
    // prefer native Share Sheet if available so user can save to Files or forward in LINE.
    if (isIOSDevice() && isInAppBrowser() && canSharePdf()) {
      const pdfFile = new File([built.blob], built.filename, { type: 'application/pdf' });
      try {
        await navigator.share({
          files: [pdfFile],
          title: 'บัตรประจำตัวสอบ BAANKRUMOD PRE-TEST 2027',
          text: student.fullNameTh + ' (รหัสสอบ ' + student.code + ')'
        });
        return { shared: true };
      } catch (err) {
        if (err && err.name === 'AbortError') {
          return { cancelled: true };
        }
      }
    }

    return triggerBlobDownload(built.blob, built.filename);
  }

  async function renderPreviewDataUrl(student, size) {
    const logoImg = await getLogoImage();
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const rendered = size === 'a5'
      ? renderA5Canvas(student, logoImg)
      : renderA4Canvas(student, logoImg);
    try {
      return rendered.canvas.toDataURL('image/png');
    } finally {
      releaseCanvas(rendered.canvas);
    }
  }

  window.BKMAAdmitCardPdf = {
    download: downloadPdf,
    share: sharePdf,
    canSharePdf: canSharePdf,
    isInAppBrowser: isInAppBrowser,
    renderPreviewDataUrl: renderPreviewDataUrl,
    renderCanvas: async function (student, size) {
      const logoImg = await getLogoImage();
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      return size === 'a5'
        ? renderA5Canvas(student, logoImg)
        : renderA4Canvas(student, logoImg);
    }
  };
})();
