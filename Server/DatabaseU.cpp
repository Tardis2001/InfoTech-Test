//---------------------------------------------------------------------------

#pragma hdrstop

#include "DatabaseU.h"
//---------------------------------------------------------------------------
#pragma package(smart_init)
#include <System.SysUtils.hpp>
#include <Vcl.Dialogs.hpp>
TFDConnection* TDatabase::FDConnection = nullptr;
TFDPhysSQLiteDriverLink *SQLiteDriverLink = new TFDPhysSQLiteDriverLink(nullptr);
void TDatabase::InitCon()
{
    if (!FDConnection) {
        FDConnection = new TFDConnection(nullptr);
		FDConnection->DriverName = "SQLite";
		FDConnection->Params->Values["Database"] = TPath::Combine(GetCurrentDir(), "DbApp.db");
		FDConnection->Params->Values["LockingMode"] = "Normal";
        FDConnection->Params->Values["Synchronous"] = "Normal";

        try {
            FDConnection->Connected = true;
        } catch (const Exception &e) {
			throw Exception("Erro ao conectar SQLite:"+ e.Message);
        }
    }
}

TFDConnection* TDatabase::GetCon()
{
    if (!FDConnection) InitCon();
    return FDConnection;
}

void TDatabase::CloseCon()
{
    if (FDConnection) {
        FDConnection->Connected = false;
        delete FDConnection;
        FDConnection = nullptr;
    }
}
